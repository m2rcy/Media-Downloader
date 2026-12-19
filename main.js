const { app, BrowserWindow, ipcMain, dialog, shell, clipboard } = require('electron');
const path = require('path');
const fs = require('fs');
const { spawn } = require('child_process');
const rawFfmpegPath = require('ffmpeg-static');
const ffmpegPath = rawFfmpegPath ? rawFfmpegPath.replace('app.asar', 'app.asar.unpacked') : '';
const spotifyUrlInfo = require('spotify-url-info');

const { getData: getSpotifyData, getTracks: getSpotifyTracks } = spotifyUrlInfo(globalThis.fetch);

let mainWindow = null;
const activeProcesses = new Map();

function getBinDir() {
  return path.join(app.getPath('userData'), 'bin');
}

function getYtDlpPath() {
  const exeName = process.platform === 'win32' ? 'yt-dlp.exe' : 'yt-dlp';
  return path.join(getBinDir(), exeName);
}

function getHistoryPath() {
  return path.join(app.getPath('userData'), 'download-history.json');
}

function getSettingsPath() {
  return path.join(app.getPath('userData'), 'settings.json');
}

function readSettings() {
  const defaults = {
    outputDir: app.getPath('downloads'),
    cookiesBrowser: 'none',
    defaultFormat: 'mp4',
    defaultQuality: 'best',
    defaultBitrate: '320',
    language: 'tr'
  };
  try {
    const p = getSettingsPath();
    if (!fs.existsSync(p)) return defaults;
    return { ...defaults, ...JSON.parse(fs.readFileSync(p, 'utf8')) };
  } catch {
    return defaults;
  }
}

function writeSettings(next) {
  const merged = { ...readSettings(), ...next };
  fs.writeFileSync(getSettingsPath(), JSON.stringify(merged, null, 2), 'utf8');
  return merged;
}

function readHistory() {
  try {
    const p = getHistoryPath();
    if (!fs.existsSync(p)) return [];
    return JSON.parse(fs.readFileSync(p, 'utf8'));
  } catch {
    return [];
  }
}

function saveHistoryItem(item) {
  try {
    const history = readHistory().filter((h) => h.id !== item.id);
    history.unshift(item);
    fs.writeFileSync(getHistoryPath(), JSON.stringify(history.slice(0, 60), null, 2), 'utf8');
  } catch (err) {
    console.error('History save error:', err);
  }
}

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1100,
    height: 760,
    minWidth: 900,
    minHeight: 640,
    backgroundColor: '#000000',
    icon: path.join(__dirname, 'assets', 'app-icon.ico'),
    title: 'Medya İndirici',
    autoHideMenuBar: true,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false
    }
  });

  mainWindow.loadFile(path.join(__dirname, 'renderer', 'index.html'));
}

app.whenReady().then(() => {
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  for (const [, proc] of activeProcesses) {
    try {
      proc.kill('SIGTERM');
    } catch {}
  }
  activeProcesses.clear();
  if (process.platform !== 'darwin') app.quit();
});

async function ensureYtDlp(sender) {
  const ytDlpPath = getYtDlpPath();
  if (fs.existsSync(ytDlpPath)) {
    return ytDlpPath;
  }

  fs.mkdirSync(getBinDir(), { recursive: true });
  const downloadUrl =
    process.platform === 'win32'
      ? 'https://github.com/yt-dlp/yt-dlp/releases/latest/download/yt-dlp.exe'
      : 'https://github.com/yt-dlp/yt-dlp/releases/latest/download/yt-dlp';

  sender?.send('engine-status', {
    ready: false,
    message: 'İndirme motoru indiriliyor...',
    progress: 0
  });

  const res = await fetch(downloadUrl, { redirect: 'follow' });
  if (!res.ok || !res.body) {
    throw new Error(`yt-dlp indirilemedi (HTTP ${res.status})`);
  }

  const totalBytes = Number(res.headers.get('content-length') || 0);
  let downloadedBytes = 0;

  const tempPath = `${ytDlpPath}.tmp`;
  const fileStream = fs.createWriteStream(tempPath);
  const reader = res.body.getReader();

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    downloadedBytes += value.length;
    fileStream.write(Buffer.from(value));
    if (totalBytes > 0) {
      const pct = Math.round((downloadedBytes / totalBytes) * 100);
      sender?.send('engine-status', {
        ready: false,
        message: `Motor hazırlanıyor (%${pct})`,
        progress: pct
      });
    }
  }

  await new Promise((resolve, reject) => {
    fileStream.on('finish', resolve);
    fileStream.on('error', reject);
    fileStream.end();
  });

  fs.renameSync(tempPath, ytDlpPath);
  if (process.platform !== 'win32') {
    fs.chmodSync(ytDlpPath, 0o755);
  }

  sender?.send('engine-status', {
    ready: true,
    message: 'Motor hazır',
    progress: 100
  });

  return ytDlpPath;
}

function runYtDlpJson(ytDlpPath, args) {
  return new Promise((resolve, reject) => {
    const proc = spawn(ytDlpPath, args, { windowsHide: true });
    let stdout = '';
    let stderr = '';
    proc.stdout.on('data', (d) => (stdout += d.toString()));
    proc.stderr.on('data', (d) => (stderr += d.toString()));
    proc.on('error', reject);
    proc.on('close', (code) => {
      if (code !== 0) {
        return reject(new Error(stderr.trim() || `yt-dlp hata kodu: ${code}`));
      }
      try {
        resolve(JSON.parse(stdout));
      } catch {
        reject(new Error('Medya bilgisi ayrıştırılamadı.'));
      }
    });
  });
}

async function resolveSpotifyInfo(url) {
  try {
    const data = await getSpotifyData(url);
    const tracks = await getSpotifyTracks(url).catch(() => []);
    const isCollection = data.type === 'playlist' || data.type === 'album';
    const cover =
      data.coverArt?.sources?.[0]?.url ||
      data.visualIdentity?.image?.[0]?.url ||
      data.images?.[0]?.url ||
      '';

    const artist =
      data.artists?.map((a) => a.name).join(', ') ||
      data.subtitle ||
      data.ownerV2?.data?.name ||
      'Spotify';

    const mappedTracks =
      tracks && tracks.length > 0
        ? tracks.map((t) => ({
            title: t.name || t.title || 'Bilinmeyen Parça',
            artist: t.artists?.map((a) => a.name).join(', ') || t.artist || artist,
            duration: t.duration ? Math.round(t.duration / 1000) : 0
          }))
        : [
            {
              title: data.name || data.title || 'Spotify Parçası',
              artist,
              duration: data.duration ? Math.round(data.duration / 1000) : 0
            }
          ];

    return {
      platform: 'spotify',
      title: data.name || data.title || mappedTracks[0].title,
      author: artist,
      thumbnail: cover,
      duration: isCollection ? 0 : mappedTracks[0].duration,
      isPlaylist: isCollection && mappedTracks.length > 1,
      itemCount: mappedTracks.length,
      tracks: mappedTracks
    };
  } catch {
    const oembedRes = await fetch(`https://open.spotify.com/oembed?url=${encodeURIComponent(url)}`);
    if (!oembedRes.ok) {
      throw new Error('Spotify bağlantısı okunamadı. Bağlantının herkese açık olduğundan emin olun.');
    }
    const oembed = await oembedRes.json();
    return {
      platform: 'spotify',
      title: oembed.title || 'Spotify İçeriği',
      author: oembed.author_name || 'Spotify',
      thumbnail: oembed.thumbnail_url || '',
      duration: 0,
      isPlaylist: false,
      itemCount: 1,
      tracks: [{ title: oembed.title || 'Spotify İçeriği', artist: oembed.author_name || '', duration: 0 }]
    };
  }
}

function buildYtDlpArgs({ url, format, quality, audioBitrate, outputDir, playerClient, cookiesBrowser }) {
  const args = [
    '--no-warnings',
    '--newline',
    '--no-mtime',
    '--force-ipv4',
    '--retries',
    '5',
    '--fragment-retries',
    '5',
    '--concurrent-fragments',
    '4',
    '--ffmpeg-location',
    ffmpegPath,
    '--print',
    'after_move:filepath',
    '-o',
    path.join(outputDir, '%(title).180B.%(ext)s')
  ];

  if (playerClient) {
    args.push('--extractor-args', `youtube:player_client=${playerClient}`);
  }

  if (cookiesBrowser && cookiesBrowser !== 'none') {
    args.push('--cookies-from-browser', cookiesBrowser);
  }

  const isAudio = ['mp3', 'm4a', 'wav', 'flac'].includes(format);

  if (isAudio) {
    args.push('-f', 'bestaudio/best', '-x', '--audio-format', format);
    if (format === 'mp3' || format === 'm4a') {
      const bitrateMap = { '320': '0', '192': '2', '128': '5' };
      args.push('--audio-quality', bitrateMap[audioBitrate] || '0');
    }
    if (format !== 'wav') {
      args.push('--embed-thumbnail', '--add-metadata');
    }
  } else if (format === 'mp4') {
    if (quality && quality !== 'best') {
      args.push(
        '-f',
        `bestvideo[height<=${quality}][ext=mp4]+bestaudio[ext=m4a]/bestvideo[height<=${quality}]+bestaudio/best[height<=${quality}]/best`,
        '--merge-output-format',
        'mp4'
      );
    } else {
      args.push(
        '-f',
        'bestvideo[ext=mp4]+bestaudio[ext=m4a]/bestvideo+bestaudio/best',
        '--merge-output-format',
        'mp4'
      );
    }
  } else if (format === 'webm') {
    if (quality && quality !== 'best') {
      args.push(
        '-f',
        `bestvideo[height<=${quality}]+bestaudio/best[height<=${quality}]/best`,
        '--merge-output-format',
        'webm'
      );
    } else {
      args.push('-f', 'bestvideo+bestaudio/best', '--merge-output-format', 'webm');
    }
  }

  args.push(url);
  return args;
}

function runSingleDownload({ id, ytDlpPath, args, sender, progressOffset = 0, progressScale = 1, label = '' }) {
  return new Promise((resolve, reject) => {
    const proc = spawn(ytDlpPath, args, { windowsHide: true });
    activeProcesses.set(id, proc);

    let lastFilePath = '';
    let stderrTail = '';

    const handleLine = (line) => {
      const trimmed = line.trim();
      if (!trimmed) return;

      if (!trimmed.startsWith('[') && (trimmed.includes('\\') || trimmed.includes('/')) && fs.existsSync(trimmed)) {
        lastFilePath = trimmed;
      }

      const pctMatch = trimmed.match(/\[download\]\s+(\d+(?:\.\d+)?)%/);
      if (pctMatch) {
        const rawPct = parseFloat(pctMatch[1]);
        const speedMatch = trimmed.match(/at\s+([^\s]+)/);
        const etaMatch = trimmed.match(/ETA\s+([^\s]+)/);
        const totalPct = Math.min(99, Math.round(progressOffset + rawPct * progressScale));
        sender.send('download-progress', {
          id,
          status: 'downloading',
          percent: totalPct,
          speed: speedMatch ? speedMatch[1] : '',
          eta: etaMatch ? etaMatch[1] : '',
          detail: label || 'İndiriliyor...'
        });
      } else if (trimmed.includes('[ExtractAudio]') || trimmed.includes('[Merger]')) {
        sender.send('download-progress', {
          id,
          status: 'processing',
          percent: Math.min(99, Math.round(progressOffset + 95 * progressScale)),
          speed: '',
          eta: '',
          detail: 'Dönüştürülüyor ve birleştiriliyor...'
        });
      }
    };

    let stdoutBuf = '';
    proc.stdout.on('data', (chunk) => {
      stdoutBuf += chunk.toString();
      const lines = stdoutBuf.split(/\r?\n/);
      stdoutBuf = lines.pop() || '';
      lines.forEach(handleLine);
    });

    proc.stderr.on('data', (chunk) => {
      stderrTail = (stderrTail + chunk.toString()).slice(-1500);
    });

    proc.on('error', (err) => {
      activeProcesses.delete(id);
      reject(err);
    });

    proc.on('close', (code, signal) => {
      activeProcesses.delete(id);
      if (stdoutBuf.trim()) handleLine(stdoutBuf);

      if (signal === 'SIGTERM' || signal === 'SIGKILL') {
        return reject(new Error('CANCELLED'));
      }
      if (code !== 0) {
        return reject(new Error(stderrTail.trim() || `İndirme başarısız (kod: ${code})`));
      }
      resolve(lastFilePath);
    });
  });
}

async function runWithFallback({ id, ytDlpPath, options, sender, progressOffset = 0, progressScale = 1, label = '' }) {
  const strategies = [
    { client: null, desc: label },
    { client: 'tv,web', desc: 'Alternatif sunucu deneniyor...' },
    { client: 'android_vr,ios', desc: 'Mobil istemci deneniyor...' }
  ];

  let lastError = null;

  for (let i = 0; i < strategies.length; i++) {
    const strat = strategies[i];
    const args = buildYtDlpArgs({ ...options, playerClient: strat.client });

    try {
      return await runSingleDownload({
        id,
        ytDlpPath,
        args,
        sender,
        progressOffset,
        progressScale,
        label: strat.desc
      });
    } catch (err) {
      lastError = err;
      if (err.message === 'CANCELLED') throw err;

      const msg = err.message || '';
      const isRetryable = /403|Forbidden|Sign in|nsig|SABR|unavailable|Requested format/i.test(msg);
      if (!isRetryable || i === strategies.length - 1) {
        throw err;
      }

      sender.send('download-progress', {
        id,
        status: 'preparing',
        percent: Math.max(5, Math.round(progressOffset)),
        detail: 'Alternatif yöntem deneniyor...'
      });
    }
  }

  throw lastError;
}

// IPC Handlers
ipcMain.handle('check-engine', async (event) => {
  try {
    await ensureYtDlp(event.sender);
    return { ready: true, ffmpegReady: fs.existsSync(ffmpegPath) };
  } catch (err) {
    return { ready: false, error: err.message };
  }
});

ipcMain.handle('update-engine', async (event) => {
  try {
    const ytDlpPath = await ensureYtDlp(event.sender);
    return await new Promise((resolve) => {
      const proc = spawn(ytDlpPath, ['-U'], { windowsHide: true });
      let out = '';
      proc.stdout.on('data', (d) => (out += d.toString()));
      proc.stderr.on('data', (d) => (out += d.toString()));
      proc.on('close', (code) => {
        resolve({
          ok: code === 0,
          message: out.trim() || (code === 0 ? 'Motor güncel.' : 'Güncelleme başarısız.')
        });
      });
    });
  } catch (err) {
    return { ok: false, message: err.message };
  }
});

ipcMain.handle('get-default-folder', () => readSettings().outputDir);
ipcMain.handle('get-settings', () => readSettings());
ipcMain.handle('save-settings', (_, next) => writeSettings(next));

ipcMain.handle('select-folder', async () => {
  const result = await dialog.showOpenDialog(mainWindow, {
    properties: ['openDirectory', 'createDirectory'],
    title: 'İndirme Klasörünü Seçin'
  });
  if (result.canceled || !result.filePaths.length) return null;
  return result.filePaths[0];
});

ipcMain.handle('open-folder', async (_, targetPath) => {
  if (!targetPath) return;
  if (fs.existsSync(targetPath) && fs.statSync(targetPath).isFile()) {
    shell.showItemInFolder(targetPath);
  } else {
    shell.openPath(targetPath);
  }
});

ipcMain.handle('open-external', async (_, url) => {
  if (url && /^https?:\/\//i.test(url)) {
    await shell.openExternal(url);
  }
});

ipcMain.handle('read-clipboard', () => clipboard.readText().trim());
ipcMain.handle('get-history', () => readHistory());

ipcMain.handle('clear-history', () => {
  try {
    const p = getHistoryPath();
    if (fs.existsSync(p)) fs.unlinkSync(p);
  } catch {}
  return [];
});

ipcMain.handle('analyze-url', async (event, { url }) => {
  try {
    if (!url || !/^https?:\/\//i.test(url)) {
      throw new Error('Lütfen geçerli bir http/https bağlantısı girin.');
    }

    if (url.includes('open.spotify.com')) {
      const info = await resolveSpotifyInfo(url);
      return { ok: true, data: info };
    }

    const ytDlpPath = await ensureYtDlp(event.sender);
    const settings = readSettings();
    const args = [
      '--dump-single-json',
      '--no-warnings',
      '--flat-playlist',
      '--no-playlist',
      '--force-ipv4'
    ];
    if (settings.cookiesBrowser && settings.cookiesBrowser !== 'none') {
      args.push('--cookies-from-browser', settings.cookiesBrowser);
    }
    args.push(url);

    const json = await runYtDlpJson(ytDlpPath, args);
    const isPlaylist = json._type === 'playlist' && Array.isArray(json.entries);
    return {
      ok: true,
      data: {
        platform: json.extractor_key?.toLowerCase() || 'other',
        title: json.title || 'Medya',
        author: json.uploader || json.channel || json.creator || '',
        thumbnail: json.thumbnail || json.thumbnails?.[0]?.url || '',
        duration: json.duration || 0,
        isPlaylist,
        itemCount: isPlaylist ? json.entries.length : 1
      }
    };
  } catch (err) {
    return { ok: false, error: err.message };
  }
});

ipcMain.handle('cancel-download', (_, id) => {
  const proc = activeProcesses.get(id);
  if (proc) {
    try {
      proc.kill('SIGTERM');
    } catch {}
    activeProcesses.delete(id);
    return true;
  }
  return false;
});

ipcMain.handle('start-download', async (event, payload) => {
  const { id, url, platform, format, quality, audioBitrate, outputDir, title } = payload;
  const settings = readSettings();

  try {
    const ytDlpPath = await ensureYtDlp(event.sender);
    fs.mkdirSync(outputDir, { recursive: true });

    let finalFilePath = '';
    let resolvedTitle = title || url;

    if (platform === 'spotify' || url.includes('open.spotify.com')) {
      event.sender.send('download-progress', {
        id,
        status: 'preparing',
        percent: 5,
        detail: 'Spotify parça bilgisi alınıyor...'
      });

      const spInfo = await resolveSpotifyInfo(url);
      resolvedTitle = spInfo.title;
      const tracks = spInfo.tracks.slice(0, 25);
      const audioFormat = ['mp3', 'm4a', 'wav', 'flac'].includes(format) ? format : 'mp3';

      for (let i = 0; i < tracks.length; i++) {
        const track = tracks[i];
        const query = `ytsearch1:${track.artist ? `${track.artist} - ` : ''}${track.title} audio`;
        const label =
          tracks.length > 1
            ? `Parça ${i + 1}/${tracks.length}: ${track.title}`
            : `${track.artist ? `${track.artist} - ` : ''}${track.title}`;

        finalFilePath = await runWithFallback({
          id,
          ytDlpPath,
          options: {
            url: query,
            format: audioFormat,
            quality,
            audioBitrate,
            outputDir,
            cookiesBrowser: settings.cookiesBrowser
          },
          sender: event.sender,
          progressOffset: (i / tracks.length) * 100,
          progressScale: 1 / tracks.length,
          label
        });
      }
    } else {
      event.sender.send('download-progress', {
        id,
        status: 'preparing',
        percent: 2,
        detail: 'Bağlantı hazırlanıyor...'
      });

      finalFilePath = await runWithFallback({
        id,
        ytDlpPath,
        options: {
          url,
          format,
          quality,
          audioBitrate,
          outputDir,
          cookiesBrowser: settings.cookiesBrowser
        },
        sender: event.sender,
        label: 'İndiriliyor...'
      });
    }

    const resultPath = finalFilePath || outputDir;
    const historyItem = {
      id,
      title: resolvedTitle,
      url,
      platform,
      format: format.toUpperCase(),
      filePath: resultPath,
      outputDir,
      completedAt: new Date().toISOString()
    };
    saveHistoryItem(historyItem);

    event.sender.send('download-progress', {
      id,
      status: 'completed',
      percent: 100,
      filePath: resultPath,
      detail: 'Tamamlandı'
    });

    return { ok: true, filePath: resultPath, title: resolvedTitle };
  } catch (err) {
    const isCancelled = err.message === 'CANCELLED';
    const cleanErr = (err.message || '').replace(/^ERROR:\s*/i, '').split('\n')[0];
    event.sender.send('download-progress', {
      id,
      status: isCancelled ? 'cancelled' : 'error',
      percent: 0,
      detail: isCancelled ? 'İptal edildi' : cleanErr
    });
    return { ok: false, error: cleanErr };
  }
});

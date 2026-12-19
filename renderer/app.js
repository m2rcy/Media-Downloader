const i18n = {
  tr: {
    appTitle: 'Medya İndirici',
    appSubtitle: 'v1.1 • Masaüstü',
    navDownloader: 'İndirici',
    navDownloads: 'İndirmeler',
    navSettings: 'Ayarlar',
    openFolder: 'Klasörü Aç',
    engineChecking: 'Motor kontrol...',
    engineReady: 'Motor hazır',
    engineError: 'Motor hatası',
    newDownloadTitle: 'Yeni İndirme',
    newDownloadSub: 'Platform seçin veya bağlantıyı yapıştırın, formatı belirleyip indirin.',
    platformLabel: 'Platform',
    platformOther: 'Diğer',
    urlLabel: 'Bağlantı Adresi',
    urlPlaceholder: 'https://www.youtube.com/watch?v=... veya Spotify linki yapıştırın',
    btnDownload: 'İndir',
    btnPreview: 'Önizle',
    btnAnalyzing: 'Analiz...',
    outputTypeLabel: 'Çıktı Türü',
    typeVideo: 'Video',
    typeAudio: 'Ses',
    typeLossless: 'Kayıpsız',
    videoQualityLabel: 'Video Kalitesi',
    qBest: 'En Yüksek (4K / 1080p)',
    audioQualityLabel: 'Ses Kalitesi',
    bBest: '320 kbps (En Yüksek)',
    bBalanced: '192 kbps (Dengeli)',
    bSmall: '128 kbps (Küçük Boyut)',
    saveFolderLabel: 'Kayıt Klasörü:',
    btnChange: 'Değiştir',
    btnStartDownload: 'İndirmeyi Başlat',
    btnViewQueue: 'Kuyruğu Gör →',
    downloadsTitle: 'İndirmeler & Geçmiş',
    downloadsSub: 'Aktif indirmeleri takip edin, tamamlanan dosyaları klasörde açın.',
    btnClearHistory: 'Geçmişi Temizle',
    emptyDownloads: 'Henüz bir indirme yok. İndirici sekmesinden bir link yapıştırıp başlayabilirsiniz.',
    settingsTitle: 'Ayarlar',
    settingsSub: 'Kayıt konumu, indirme motoru ve YouTube erişim seçenekleri.',
    settingLangTitle: 'Uygulama Dili / Language',
    settingLangDesc: 'Arayüz dilini Türkçe veya İngilizce olarak değiştirin.',
    settingFolderTitle: 'Varsayılan İndirme Klasörü',
    btnSelectFolder: 'Klasör Seç',
    settingCookiesTitle: 'Tarayıcı Çerezleri (403 / Yaş Sınırı Çözümü)',
    settingCookiesDesc: 'Bazı YouTube videoları oturum veya doğrulama isterse tarayıcı çerezlerini kullanabilirsiniz.',
    cookieNone: 'Kullanma (Önerilen)',
    settingEngineTitle: 'İndirme Motoru (yt-dlp)',
    settingEngineDesc: 'YouTube veya diğer siteler değişiklik yaptığında motoru tek tıkla güncelleyebilirsiniz.',
    btnUpdateEngine: 'Motoru Güncelle',
    btnUpdating: 'Güncelleniyor...',
    spotifyNote: 'Spotify seçildi: Parça/albüm bilgileri alınıp yüksek kaliteli ses (MP3/M4A/WAV) olarak indirilir.',
    soundcloudNote: 'SoundCloud seçildi: Ses formatları (MP3/M4A/WAV) aktiftir.',
    statusCompleted: 'Tamamlandı',
    statusError: 'Hata',
    statusCancelled: 'İptal edildi',
    statusDownloading: 'İndiriliyor...',
    statusStarting: 'Başlatılıyor...',
    statusRetrying: 'Tekrar deneniyor...',
    etaLabel: 'Kalan',
    btnCancel: 'İptal',
    btnRetry: 'Tekrar Dene',
    btnShowInFolder: 'Klasörde Göster',
    toastPreviewFail: 'Önizleme alınamadı, doğrudan indirmeyi deneyebilirsiniz.',
    toastInvalidUrl: 'Lütfen geçerli bir video veya müzik bağlantısı girin.',
    toastQueued: 'İndirme kuyruğa eklendi.',
    toastDone: 'İndirme tamamlandı',
    toastErr: 'İndirme hatası',
    toastFolderUpdated: 'Kayıt klasörü güncellendi.',
    toastHistoryCleared: 'Geçmiş temizlendi.',
    toastCookieSaved: 'Çerez ayarı kaydedildi.',
    toastLangSaved: 'Dil Türkçe olarak ayarlandı.',
    itemsCount: 'öğe',
    readyWord: 'Hazır',
    aboutDeveloper: 'Geliştirici Hakkında'
  },
  en: {
    appTitle: 'Media Downloader',
    appSubtitle: 'v1.1 • Desktop',
    navDownloader: 'Downloader',
    navDownloads: 'Downloads',
    navSettings: 'Settings',
    openFolder: 'Open Folder',
    engineChecking: 'Checking engine...',
    engineReady: 'Engine ready',
    engineError: 'Engine error',
    newDownloadTitle: 'New Download',
    newDownloadSub: 'Choose a platform or paste a link, select your format, and download.',
    platformLabel: 'Platform',
    platformOther: 'Other',
    urlLabel: 'Media URL',
    urlPlaceholder: 'Paste a YouTube, Spotify, Instagram, TikTok or X link...',
    btnDownload: 'Download',
    btnPreview: 'Preview',
    btnAnalyzing: 'Loading...',
    outputTypeLabel: 'Output Format',
    typeVideo: 'Video',
    typeAudio: 'Audio',
    typeLossless: 'Lossless',
    videoQualityLabel: 'Video Quality',
    qBest: 'Best Available (4K / 1080p)',
    audioQualityLabel: 'Audio Quality',
    bBest: '320 kbps (Best)',
    bBalanced: '192 kbps (Balanced)',
    bSmall: '128 kbps (Compact)',
    saveFolderLabel: 'Save Folder:',
    btnChange: 'Change',
    btnStartDownload: 'Start Download',
    btnViewQueue: 'View Queue →',
    downloadsTitle: 'Downloads & History',
    downloadsSub: 'Track active downloads and open completed files in your folder.',
    btnClearHistory: 'Clear History',
    emptyDownloads: 'No downloads yet. Paste a link in the Downloader tab to get started.',
    settingsTitle: 'Settings',
    settingsSub: 'Download location, engine updates, and YouTube access options.',
    settingLangTitle: 'App Language / Dil',
    settingLangDesc: 'Switch the interface language between Turkish and English.',
    settingFolderTitle: 'Default Download Folder',
    btnSelectFolder: 'Choose Folder',
    settingCookiesTitle: 'Browser Cookies (403 / Age-Restriction Fix)',
    settingCookiesDesc: 'Use browser cookies if certain YouTube videos require sign-in or verification.',
    cookieNone: 'Disabled (Recommended)',
    settingEngineTitle: 'Download Engine (yt-dlp)',
    settingEngineDesc: 'Update the engine with one click whenever YouTube or other sites change.',
    btnUpdateEngine: 'Update Engine',
    btnUpdating: 'Updating...',
    spotifyNote: 'Spotify selected: Track/album metadata is resolved and downloaded as high-quality audio (MP3/M4A/WAV).',
    soundcloudNote: 'SoundCloud selected: Audio formats (MP3/M4A/WAV) are active.',
    statusCompleted: 'Completed',
    statusError: 'Error',
    statusCancelled: 'Cancelled',
    statusDownloading: 'Downloading...',
    statusStarting: 'Starting...',
    statusRetrying: 'Retrying...',
    etaLabel: 'ETA',
    btnCancel: 'Cancel',
    btnRetry: 'Retry',
    btnShowInFolder: 'Show in Folder',
    toastPreviewFail: 'Could not load preview, you can try downloading directly.',
    toastInvalidUrl: 'Please enter a valid video or music URL.',
    toastQueued: 'Download added to queue.',
    toastDone: 'Download completed',
    toastErr: 'Download error',
    toastFolderUpdated: 'Save folder updated.',
    toastHistoryCleared: 'History cleared.',
    toastCookieSaved: 'Cookie setting saved.',
    toastLangSaved: 'Language set to English.',
    itemsCount: 'items',
    readyWord: 'Ready',
    aboutDeveloper: 'About Developer'
  }
};

const state = {
  lang: 'tr',
  activeTab: 'downloader',
  platform: 'youtube',
  format: 'mp4',
  outputDir: '',
  analyzedTitle: '',
  engineReady: false,
  downloads: []
};

const el = {
  navMenu: document.getElementById('navMenu'),
  navBadge: document.getElementById('navBadge'),
  langSwitch: document.getElementById('langSwitch'),
  languageSelect: document.getElementById('languageSelect'),
  engineBadge: document.getElementById('engineBadge'),
  engineText: document.getElementById('engineText'),
  openDownloadsBtn: document.getElementById('openDownloadsBtn'),
  platformGrid: document.getElementById('platformGrid'),
  urlInput: document.getElementById('urlInput'),
  clearUrlBtn: document.getElementById('clearUrlBtn'),
  quickDownloadBtn: document.getElementById('quickDownloadBtn'),
  analyzeBtn: document.getElementById('analyzeBtn'),
  platformNote: document.getElementById('platformNote'),
  previewCard: document.getElementById('previewCard'),
  previewThumb: document.getElementById('previewThumb'),
  previewTitle: document.getElementById('previewTitle'),
  previewMeta: document.getElementById('previewMeta'),
  formatGroup: document.getElementById('formatGroup'),
  videoQualityGroup: document.getElementById('videoQualityGroup'),
  audioQualityGroup: document.getElementById('audioQualityGroup'),
  qualitySelect: document.getElementById('qualitySelect'),
  bitrateSelect: document.getElementById('bitrateSelect'),
  folderPathText: document.getElementById('folderPathText'),
  changeFolderBtn: document.getElementById('changeFolderBtn'),
  downloadBtn: document.getElementById('downloadBtn'),
  miniProgressCard: document.getElementById('miniProgressCard'),
  miniProgressText: document.getElementById('miniProgressText'),
  goToDownloadsBtn: document.getElementById('goToDownloadsBtn'),
  downloadsList: document.getElementById('downloadsList'),
  clearHistoryBtn: document.getElementById('clearHistoryBtn'),
  settingsFolderDesc: document.getElementById('settingsFolderDesc'),
  settingsFolderBtn: document.getElementById('settingsFolderBtn'),
  cookiesSelect: document.getElementById('cookiesSelect'),
  updateEngineBtn: document.getElementById('updateEngineBtn'),
  toastContainer: document.getElementById('toastContainer')
};

function t(key) {
  return (i18n[state.lang] && i18n[state.lang][key]) || i18n.tr[key] || key;
}

function applyLanguage(lang) {
  state.lang = lang === 'en' ? 'en' : 'tr';
  document.documentElement.lang = state.lang;

  document.querySelectorAll('[data-i18n]').forEach((node) => {
    const key = node.dataset.i18n;
    if (key) node.textContent = t(key);
  });

  el.urlInput.placeholder = t('urlPlaceholder');
  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.lang === state.lang);
  });
  el.languageSelect.value = state.lang;

  if (state.engineReady) {
    el.engineText.textContent = t('engineReady');
  }

  setPlatform(state.platform);
  renderDownloads();
}

function showToast(message, type = 'info') {
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.textContent = message;
  el.toastContainer.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(6px)';
    toast.style.transition = 'all 0.2s ease';
    setTimeout(() => toast.remove(), 220);
  }, 3000);
}

function switchTab(tabName) {
  state.activeTab = tabName;
  document.querySelectorAll('.nav-item').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.tab === tabName);
  });
  document.querySelectorAll('.tab-view').forEach((view) => {
    view.classList.toggle('active', view.id === `tab-${tabName}`);
  });
}

function detectPlatformFromUrl(url) {
  const lower = url.toLowerCase();
  if (lower.includes('youtube.com') || lower.includes('youtu.be')) return 'youtube';
  if (lower.includes('open.spotify.com')) return 'spotify';
  if (lower.includes('instagram.com')) return 'instagram';
  if (lower.includes('tiktok.com')) return 'tiktok';
  if (lower.includes('twitter.com') || lower.includes('x.com')) return 'twitter';
  if (lower.includes('soundcloud.com')) return 'soundcloud';
  if (/^https?:\/\//i.test(lower)) return 'other';
  return null;
}

function formatDuration(sec) {
  if (!sec || sec <= 0) return '';
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = Math.floor(sec % 60);
  const mm = String(m).padStart(h > 0 ? 2 : 1, '0');
  const ss = String(s).padStart(2, '0');
  return h > 0 ? `${h}:${mm}:${ss}` : `${mm}:${ss}`;
}

function setPlatform(platform) {
  state.platform = platform;
  document.querySelectorAll('.platform-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.platform === platform);
  });

  const audioOnly = platform === 'spotify' || platform === 'soundcloud';
  document.querySelectorAll('#formatGroup .pill').forEach((pill) => {
    const isVideo = pill.dataset.type === 'video';
    pill.disabled = audioOnly && isVideo;
  });

  if (audioOnly) {
    if (state.format === 'mp4' || state.format === 'webm') {
      setFormat('mp3');
    }
    el.platformNote.textContent = platform === 'spotify' ? t('spotifyNote') : t('soundcloudNote');
    el.platformNote.classList.remove('hidden');
  } else {
    el.platformNote.classList.add('hidden');
  }
}

function setFormat(format) {
  state.format = format;
  document.querySelectorAll('#formatGroup .pill').forEach((pill) => {
    pill.classList.toggle('active', pill.dataset.format === format);
  });

  const isAudio = ['mp3', 'm4a', 'wav'].includes(format);
  el.videoQualityGroup.classList.toggle('hidden', isAudio);
  el.audioQualityGroup.classList.toggle('hidden', !isAudio);
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function updateMiniProgress() {
  const active = state.downloads.find((d) =>
    ['downloading', 'preparing', 'processing'].includes(d.status)
  );
  if (!active) {
    el.miniProgressCard.classList.add('hidden');
    return;
  }
  el.miniProgressCard.classList.remove('hidden');
  el.miniProgressText.textContent = `${active.title} — %${active.percent || 0} (${active.detail || t('statusDownloading')})`;
}

function renderDownloads() {
  el.navBadge.textContent = String(state.downloads.length);
  updateMiniProgress();

  if (state.downloads.length === 0) {
    el.downloadsList.innerHTML = `<div class="empty-state">${escapeHtml(t('emptyDownloads'))}</div>`;
    return;
  }

  el.downloadsList.innerHTML = '';
  for (const item of state.downloads) {
    const row = document.createElement('div');
    row.className = `dl-item ${item.status === 'error' ? 'error' : ''}`;

    const isActive = ['downloading', 'preparing', 'processing'].includes(item.status);
    const statusText =
      item.status === 'completed'
        ? t('statusCompleted')
        : item.status === 'error'
        ? `${t('statusError')}: ${item.detail || '-'}`
        : item.status === 'cancelled'
        ? t('statusCancelled')
        : `%${item.percent || 0} • ${item.detail || t('statusDownloading')} ${
            item.speed ? `• ${item.speed}` : ''
          } ${item.eta ? `• ${t('etaLabel')}: ${item.eta}` : ''}`;

    row.innerHTML = `
      <div class="dl-top">
        <div class="dl-title" title="${escapeHtml(item.title)}">${escapeHtml(item.title)}</div>
        <div class="dl-badges">
          <span class="tag">${escapeHtml(item.platform)}</span>
          <span class="tag">${escapeHtml(item.format)}</span>
        </div>
      </div>
      <div class="progress-track">
        <div class="progress-fill" style="width: ${item.status === 'error' ? 100 : item.percent || 0}%"></div>
      </div>
      <div class="dl-bottom">
        <span class="dl-status-msg" title="${escapeHtml(statusText)}">${escapeHtml(statusText)}</span>
        <div class="dl-actions">
          ${
            isActive
              ? `<button class="btn-link muted" data-action="cancel" data-id="${item.id}">${escapeHtml(t('btnCancel'))}</button>`
              : ''
          }
          ${
            item.status === 'error' || item.status === 'cancelled'
              ? `<button class="btn-link" data-action="retry" data-id="${item.id}">${escapeHtml(t('btnRetry'))}</button>`
              : ''
          }
          ${
            item.status === 'completed'
              ? `<button class="btn-link" data-action="open" data-path="${escapeHtml(
                  item.filePath || item.outputDir
                )}">${escapeHtml(t('btnShowInFolder'))}</button>`
              : ''
          }
        </div>
      </div>
    `;
    el.downloadsList.appendChild(row);
  }
}

async function analyzeCurrentUrl() {
  const url = el.urlInput.value.trim();
  if (!url) return;

  el.analyzeBtn.disabled = true;
  el.analyzeBtn.textContent = t('btnAnalyzing');
  el.previewCard.classList.add('hidden');

  const res = await window.api.analyzeUrl({ url });
  el.analyzeBtn.disabled = false;
  el.analyzeBtn.textContent = t('btnPreview');

  if (!res.ok) {
    showToast(t('toastPreviewFail'), 'error');
    return;
  }

  const d = res.data;
  state.analyzedTitle = d.title || '';
  el.previewThumb.src = d.thumbnail || '';
  el.previewThumb.classList.toggle('hidden', !d.thumbnail);
  el.previewTitle.textContent = d.title || 'Media';

  const parts = [];
  if (d.author) parts.push(d.author);
  if (d.duration) parts.push(formatDuration(d.duration));
  if (d.isPlaylist) parts.push(`${d.itemCount} ${t('itemsCount')}`);
  el.previewMeta.textContent = parts.join(' • ') || t('readyWord');
  el.previewCard.classList.remove('hidden');
}

async function launchDownloadItem(item, options) {
  const res = await window.api.startDownload({
    id: item.id,
    url: item.url,
    platform: item.platform,
    format: options.format,
    quality: options.quality,
    audioBitrate: options.audioBitrate,
    outputDir: item.outputDir,
    title: item.title
  });

  const target = state.downloads.find((d) => d.id === item.id);
  if (!target) return;

  if (res.ok) {
    if (res.title) target.title = res.title;
    target.filePath = res.filePath;
    showToast(`${t('toastDone')}: ${target.title}`, 'success');
  } else if (res.error !== 'CANCELLED') {
    showToast(`${t('toastErr')}: ${res.error}`, 'error');
  }
  renderDownloads();
}

async function startDownload() {
  const url = el.urlInput.value.trim();
  if (!url || !/^https?:\/\//i.test(url)) {
    showToast(t('toastInvalidUrl'), 'error');
    el.urlInput.focus();
    return;
  }

  const id = `dl_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
  const item = {
    id,
    title: state.analyzedTitle || url,
    url,
    platform: state.platform,
    format: state.format.toUpperCase(),
    rawFormat: state.format,
    quality: el.qualitySelect.value,
    audioBitrate: el.bitrateSelect.value,
    outputDir: state.outputDir,
    filePath: '',
    status: 'preparing',
    percent: 2,
    speed: '',
    eta: '',
    detail: t('statusStarting')
  };

  state.downloads.unshift(item);
  renderDownloads();
  showToast(t('toastQueued'), 'info');

  await launchDownloadItem(item, {
    format: item.rawFormat,
    quality: item.quality,
    audioBitrate: item.audioBitrate
  });
}

async function pickFolder() {
  const folder = await window.api.selectFolder();
  if (!folder) return;
  state.outputDir = folder;
  el.folderPathText.textContent = folder;
  el.settingsFolderDesc.textContent = folder;
  await window.api.saveSettings({ outputDir: folder });
  showToast(t('toastFolderUpdated'), 'success');
}

async function setLanguage(lang) {
  applyLanguage(lang);
  await window.api.saveSettings({ language: state.lang });
  showToast(t('toastLangSaved'), 'success');
}

// Navigation & Language
el.navMenu.addEventListener('click', (e) => {
  const btn = e.target.closest('.nav-item');
  if (!btn) return;
  switchTab(btn.dataset.tab);
});

el.langSwitch.addEventListener('click', (e) => {
  const btn = e.target.closest('.lang-btn');
  if (!btn || btn.dataset.lang === state.lang) return;
  setLanguage(btn.dataset.lang);
});

el.languageSelect.addEventListener('change', () => {
  setLanguage(el.languageSelect.value);
});

el.goToDownloadsBtn.addEventListener('click', () => switchTab('downloads'));

document.querySelectorAll('.dev-link-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    window.api.openExternal(btn.dataset.url);
  });
});

// Platforms & Formats
el.platformGrid.addEventListener('click', (e) => {
  const btn = e.target.closest('.platform-btn');
  if (!btn) return;
  setPlatform(btn.dataset.platform);
});

el.formatGroup.addEventListener('click', (e) => {
  const pill = e.target.closest('.pill');
  if (!pill || pill.disabled) return;
  setFormat(pill.dataset.format);
});

// URL Input
el.urlInput.addEventListener('input', () => {
  const val = el.urlInput.value.trim();
  el.clearUrlBtn.classList.toggle('hidden', !val);
  state.analyzedTitle = '';
  const detected = detectPlatformFromUrl(val);
  if (detected) setPlatform(detected);
});

el.clearUrlBtn.addEventListener('click', () => {
  el.urlInput.value = '';
  el.clearUrlBtn.classList.add('hidden');
  el.previewCard.classList.add('hidden');
  state.analyzedTitle = '';
  el.urlInput.focus();
});

el.quickDownloadBtn.addEventListener('click', async () => {
  if (!el.urlInput.value.trim()) {
    const text = await window.api.readClipboard();
    if (text && /^https?:\/\//i.test(text)) {
      el.urlInput.value = text;
      el.urlInput.dispatchEvent(new Event('input'));
    }
  }
  await startDownload();
});

el.analyzeBtn.addEventListener('click', analyzeCurrentUrl);
el.changeFolderBtn.addEventListener('click', pickFolder);
el.settingsFolderBtn.addEventListener('click', pickFolder);
el.openDownloadsBtn.addEventListener('click', () => window.api.openFolder(state.outputDir));
el.downloadBtn.addEventListener('click', startDownload);

el.downloadsList.addEventListener('click', async (e) => {
  const btn = e.target.closest('button[data-action]');
  if (!btn) return;
  const action = btn.dataset.action;
  const id = btn.dataset.id;

  if (action === 'cancel') {
    window.api.cancelDownload(id);
  } else if (action === 'open') {
    window.api.openFolder(btn.dataset.path);
  } else if (action === 'retry') {
    const item = state.downloads.find((d) => d.id === id);
    if (!item) return;
    item.status = 'preparing';
    item.percent = 2;
    item.detail = t('statusRetrying');
    renderDownloads();
    await launchDownloadItem(item, {
      format: item.rawFormat || item.format.toLowerCase(),
      quality: item.quality || 'best',
      audioBitrate: item.audioBitrate || '320'
    });
  }
});

el.clearHistoryBtn.addEventListener('click', async () => {
  await window.api.clearHistory();
  state.downloads = state.downloads.filter((d) =>
    ['downloading', 'preparing', 'processing'].includes(d.status)
  );
  renderDownloads();
  showToast(t('toastHistoryCleared'));
});

el.cookiesSelect.addEventListener('change', async () => {
  await window.api.saveSettings({ cookiesBrowser: el.cookiesSelect.value });
  showToast(t('toastCookieSaved'), 'success');
});

el.updateEngineBtn.addEventListener('click', async () => {
  el.updateEngineBtn.disabled = true;
  el.updateEngineBtn.textContent = t('btnUpdating');
  const res = await window.api.updateEngine();
  el.updateEngineBtn.disabled = false;
  el.updateEngineBtn.textContent = t('btnUpdateEngine');
  showToast(res.message, res.ok ? 'success' : 'error');
});

// IPC subscriptions
window.api.onEngineStatus((data) => {
  state.engineReady = Boolean(data.ready);
  el.engineBadge.classList.remove('loading', 'ready', 'error');
  el.engineBadge.classList.add(data.ready ? 'ready' : 'loading');
  el.engineText.textContent = data.ready ? t('engineReady') : data.message;
});

window.api.onDownloadProgress((data) => {
  const item = state.downloads.find((d) => d.id === data.id);
  if (!item) return;
  item.status = data.status;
  if (typeof data.percent === 'number') item.percent = data.percent;
  if (data.speed !== undefined) item.speed = data.speed;
  if (data.eta !== undefined) item.eta = data.eta;
  if (data.detail !== undefined) item.detail = data.detail;
  if (data.filePath) item.filePath = data.filePath;
  renderDownloads();
});

// Init
async function init() {
  const settings = await window.api.getSettings();
  state.outputDir = settings.outputDir;
  el.folderPathText.textContent = settings.outputDir;
  el.settingsFolderDesc.textContent = settings.outputDir;
  el.cookiesSelect.value = settings.cookiesBrowser || 'none';

  const history = await window.api.getHistory();
  if (Array.isArray(history) && history.length > 0) {
    state.downloads = history.map((h) => ({
      ...h,
      status: 'completed',
      percent: 100,
      detail: t('statusCompleted')
    }));
  }

  applyLanguage(settings.language || 'tr');

  const engine = await window.api.checkEngine();
  state.engineReady = Boolean(engine.ready);
  el.engineBadge.classList.remove('loading', 'ready', 'error');
  if (engine.ready) {
    el.engineBadge.classList.add('ready');
    el.engineText.textContent = t('engineReady');
  } else {
    el.engineBadge.classList.add('error');
    el.engineText.textContent = engine.error || t('engineError');
  }
}

init();

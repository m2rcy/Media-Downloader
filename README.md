# Media Downloader

A sleek, pitch-black **Electron** desktop application for downloading videos and audio from **YouTube, Spotify, Instagram, TikTok, X (Twitter), SoundCloud**, and 1000+ other sites supported by `yt-dlp`.

Built with a lightweight animated particle background, smooth tabbed navigation, and full **Turkish / English (`TR / EN`)** language support.

---

## Features

- **Multi-Platform Support (with Auto-Detection):**
  - YouTube, Spotify, Instagram, TikTok, X / Twitter, SoundCloud, and Other (`yt-dlp` supported sites)
  - Automatically detects the platform when you paste a link
- **Video & Audio Formats:**
  - Video: `MP4`, `WebM` (`Best / 4K`, `1080p`, `720p`, `480p`, `360p`)
  - Audio: `MP3`, `M4A`, `WAV` (`320 kbps`, `192 kbps`, `128 kbps`, embedded cover art & metadata)
- **Spotify Support:** Resolves track, album, and playlist metadata and downloads high-quality matching audio.
- **Smart Retry & 403 Protection:** Automatic fallback client strategies + IPv4 forcing + optional browser cookies (`Chrome`, `Edge`, `Firefox`, `Brave`) and one-click `yt-dlp -U` engine update in Settings.
- **Modern Obsidian UI:** Pitch-black theme with a lightweight, low-CPU floating particle canvas background and smooth transitions.
- **Bilingual (`TR / EN`):** Instant language toggle from the sidebar or Settings.
- **Live Queue & History:** Real-time progress bar, download speed, ETA, cancel/retry buttons, and "Show in Folder".

---

## Quick Start (Run from Source)

### Requirements
- [Node.js](https://nodejs.org/) (v18+ recommended)

### Run
```bash
npm install
npm start
```
On Windows, you can also double-click **`Start_App.bat`**.

*(On first launch, `yt-dlp.exe` is downloaded automatically into the app's userData folder. `ffmpeg` is bundled via `ffmpeg-static`.)*

---

## Build Windows Portable `.exe`

```bash
npm run build
```
The output executable will be generated at:
```text
dist/Medya Indirici.exe
```

---

## Developer

**m2rcy**
- guns.lol: [guns.lol/m2rcy](https://guns.lol/m2rcy)
- GitHub: [github.com/m2rcy](https://github.com/m2rcy)
- Spotify: [Spotify Profile](https://open.spotify.com/user/4gqme7ygf0gyqgvxig0e5y4dg?si=60d3973a0a1f40eb)
- Discord: [Discord Profile](https://discord.com/users/1474932300071436419)

---

## License

This project is licensed under the **MIT License**.

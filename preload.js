const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('api', {
  checkEngine: () => ipcRenderer.invoke('check-engine'),
  updateEngine: () => ipcRenderer.invoke('update-engine'),
  selectFolder: () => ipcRenderer.invoke('select-folder'),
  getDefaultFolder: () => ipcRenderer.invoke('get-default-folder'),
  openFolder: (filePath) => ipcRenderer.invoke('open-folder', filePath),
  openExternal: (url) => ipcRenderer.invoke('open-external', url),
  analyzeUrl: (payload) => ipcRenderer.invoke('analyze-url', payload),
  startDownload: (payload) => ipcRenderer.invoke('start-download', payload),
  cancelDownload: (id) => ipcRenderer.invoke('cancel-download', id),
  getHistory: () => ipcRenderer.invoke('get-history'),
  clearHistory: () => ipcRenderer.invoke('clear-history'),
  getSettings: () => ipcRenderer.invoke('get-settings'),
  saveSettings: (settings) => ipcRenderer.invoke('save-settings', settings),
  readClipboard: () => ipcRenderer.invoke('read-clipboard'),
  onEngineStatus: (cb) => {
    const listener = (_, data) => cb(data);
    ipcRenderer.on('engine-status', listener);
    return () => ipcRenderer.removeListener('engine-status', listener);
  },
  onDownloadProgress: (cb) => {
    const listener = (_, data) => cb(data);
    ipcRenderer.on('download-progress', listener);
    return () => ipcRenderer.removeListener('download-progress', listener);
  }
});

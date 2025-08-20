

const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  runScheduler: (data) => ipcRenderer.invoke('run-scheduler', data)
});


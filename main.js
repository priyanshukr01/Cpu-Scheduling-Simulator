const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const { execFile } = require('child_process');
const fs = require('fs');

function createWindow() {
  const win = new BrowserWindow({
    width: 1000,
    height: 800,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false
    }
  });

  win.loadFile(path.join(__dirname, 'Frontend/index.html'));
}

app.whenReady().then(() => {
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

// IPC: Handle frontend request, run scheduler.exe, return result
ipcMain.handle('run-scheduler', async (event, data) => {
  const inputPath = path.join(__dirname, 'output', 'input.json');
  const outputPath = path.join(__dirname, 'output', 'result.json');
  const exePath = path.join(__dirname, 'Backend', 'scheduler.exe');

  // Write input JSON
  fs.writeFileSync(inputPath, JSON.stringify(data));

  // Run C++ executable
  return new Promise((resolve, reject) => {
    execFile(exePath, (error, stdout, stderr) => {
      if (error) {
        console.error('Execution error:', error);
        reject('Scheduler failed to run.');
        return;
      }

      try {
        const result = fs.readFileSync(outputPath, 'utf-8');
        resolve(result);
      } catch (readErr) {
        console.error('Error reading output:', readErr);
        reject('Failed to read output.');
      }
    });
  });
});

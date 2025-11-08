const { app, BrowserWindow } = require('electron');
const path = require('path');

function createWindow() {
  // Create the browser window.
  const win = new BrowserWindow({
    width: 375, // Your mobile container width
    height: 812, // Your mobile container height
    webPreferences: {
      preload: path.join(__dirname, 'preload.js')
    }
  });

  // Load your starting HTML file
  win.loadFile('Loading.html');

  // Open the DevTools (optional, for debugging)
  // win.webContents.openDevTools();
}

// This method is called when Electron is ready
app.whenReady().then(() => {
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

// Quit when all windows are closed
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});
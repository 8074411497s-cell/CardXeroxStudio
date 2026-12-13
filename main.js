const { app, BrowserWindow, ipcMain } = require("electron");
const path = require("path");
function createWindow() {
  const win = new BrowserWindow({
    width: 1440, height: 950, minWidth: 900, minHeight: 650,
    backgroundColor: "#131921", title: "Card Xerox Studio", autoHideMenuBar: true,
    webPreferences: { preload: path.join(__dirname, "preload.js"), contextIsolation: true, nodeIntegration: false, sandbox: true }
  });
  win.maximize();
  win.loadFile(path.join(__dirname, "app", "index.html"));
}
app.whenReady().then(() => {
  createWindow();
  app.on("activate", () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); });
});
app.on("window-all-closed", () => { if (process.platform !== "darwin") app.quit(); });
ipcMain.handle("cardxerox:print", (event, landscape) => {
  const win = BrowserWindow.fromWebContents(event.sender);
  if (!win) return { success: false, failureReason: "no window" };
  return new Promise((resolve) => {
    win.webContents.print({ silent: false, printBackground: true, pageSize: "A4", landscape, margins: { marginType: "none" } },
      (success, failureReason) => resolve({ success, failureReason: failureReason || "" }));
  });
});

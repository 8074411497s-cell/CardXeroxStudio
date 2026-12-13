const { contextBridge, ipcRenderer } = require("electron");
contextBridge.exposeInMainWorld("CardXeroxDesktop", {
  printA4: (landscape) => ipcRenderer.invoke("cardxerox:print", !!landscape)
});

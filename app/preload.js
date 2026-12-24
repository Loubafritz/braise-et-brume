const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('jeuPC', {
  etat: () => ipcRenderer.invoke('etat'),
  photo: (nom, octets) => ipcRenderer.invoke('photo', nom, octets),
  quitter: () => ipcRenderer.send('quitter'),
  plein: () => ipcRenderer.send('plein'),
  cherche: () => ipcRenderer.send('cherche'),
  installe: () => ipcRenderer.send('installe'),
  surMaj: f => ipcRenderer.on('maj', (e, m) => f(m))
});

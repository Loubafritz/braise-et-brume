// Fenêtre Windows de Braise et Brume, et mises à jour.
const { app, BrowserWindow, protocol, net, ipcMain, dialog, shell, Menu } = require('electron');
const path = require('path'), fs = require('fs'), { pathToFileURL } = require('url');
const JEU = path.join(__dirname, '..', 'sortie-jeu'), MAISON = 'jeu://braise/';
// une origine fixe : la sauvegarde (localStorage) survit aux mises à jour
protocol.registerSchemesAsPrivileged([{ scheme: 'jeu', privileges: { standard: true, secure: true, supportFetchAPI: true } }]);
app.commandLine.appendSwitch('force_high_performance_gpu');
let win = null, maj = { etat: 'rien' };
if (!app.requestSingleInstanceLock()) app.quit();
else {
  app.on('second-instance', () => { if (win) { if (win.isMinimized()) win.restore(); win.focus(); } });
  app.whenReady().then(demarre);
}
app.on('window-all-closed', () => app.quit());

function demarre() {
  Menu.setApplicationMenu(null);
  protocol.handle('jeu', r => {
    const u = new URL(r.url), f = path.normalize(path.join(JEU, decodeURIComponent(u.pathname === '/' ? '/index.html' : u.pathname)));
    if (!f.startsWith(JEU + path.sep) || !fs.existsSync(f)) return new Response('', { status: 404 });
    return net.fetch(pathToFileURL(f).toString());
  });
  win = new BrowserWindow({
    width: 1280, height: 800, minWidth: 800, minHeight: 500, show: false, backgroundColor: '#101318', title: 'Braise et Brume',
    webPreferences: { preload: path.join(__dirname, 'preload.js'), contextIsolation: true, sandbox: true, nodeIntegration: false, spellcheck: false }
  });
  win.once('ready-to-show', () => { win.maximize(); win.show(); });
  win.on('closed', () => { win = null; });
  win.webContents.setWindowOpenHandler(({ url }) => { if (url.startsWith('https://')) shell.openExternal(url); return { action: 'deny' }; });
  win.webContents.on('will-navigate', (e, url) => { if (!url.startsWith(MAISON)) e.preventDefault(); });
  win.webContents.on('before-input-event', (e, i) => {
    if (i.type === 'keyDown' && i.key === 'F11') { win.setFullScreen(!win.isFullScreen()); e.preventDefault(); }
  });
  win.loadURL(MAISON);
  misesAJour();
}

const mien = e => win && e.senderFrame?.url.startsWith(MAISON);
ipcMain.on('quitter', e => { if (mien(e)) app.quit(); });
ipcMain.on('plein', e => { if (mien(e)) win.setFullScreen(!win.isFullScreen()); });
ipcMain.handle('etat', e => mien(e) ? { version: app.getVersion(), maj } : null);
ipcMain.handle('photo', async (e, nom, octets) => {
  if (!mien(e)) return false;
  const r = await dialog.showSaveDialog(win, { defaultPath: path.join(app.getPath('pictures'), path.basename(String(nom))), filters: [{ name: 'Image', extensions: ['jpg'] }] });
  if (r.canceled) return false;
  await fs.promises.writeFile(r.filePath, Buffer.from(octets));
  return true;
});

// Mises à jour : lues dans les « Releases » du dépôt GitHub. Le téléchargement se fait pendant qu'on joue, l'installation au clic ou à la fermeture.
let up = null;
function dis(m) { maj = m; win?.webContents.send('maj', m); }
function misesAJour() {
  if (!app.isPackaged || !fs.existsSync(path.join(process.resourcesPath, 'app-update.yml'))) return;
  up = require('electron-updater').autoUpdater;
  up.autoDownload = true; up.autoInstallOnAppQuit = true;
  up.on('checking-for-update', () => dis({ etat: 'cherche' }));
  up.on('update-not-available', () => dis({ etat: 'ajour' }));
  up.on('update-available', i => dis({ etat: 'charge', version: i.version, p: 0 }));
  up.on('download-progress', p => dis({ etat: 'charge', version: maj.version, p: Math.round(p.percent) }));
  up.on('update-downloaded', i => dis({ etat: 'prete', version: i.version }));
  up.on('error', () => dis({ etat: 'erreur' }));
  cherche();
}
const cherche = () => { if (up && !['charge', 'prete', 'cherche'].includes(maj.etat)) up.checkForUpdates().catch(() => {}); };
ipcMain.on('cherche', e => { if (mien(e)) cherche(); });
ipcMain.on('installe', e => { if (mien(e) && maj.etat === 'prete') up.quitAndInstall(true, true); });

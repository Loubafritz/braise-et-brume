// Ce que la version Windows ajoute au menu : plein écran, quitter, version et mises à jour. Aussi : enregistrer une photo.
const J = window.jeuPC, menu = document.getElementById('menu');
window.claude ??= { use: async n => n === 'downloads' ? { save: async ({ filename, data }) => { if (!await J.photo(filename, new Uint8Array(await data.arrayBuffer()))) throw Object.assign(Error(), { code: 'declined' }); } } : null };
const b = (t, f) => { const e = document.createElement('button'); e.className = 'link'; e.textContent = t; e.onclick = f; return e; };
menu.querySelector('.row').append(b('Plein écran (F11)', J.plein), b('Quitter', J.quitter));
const l = document.createElement('div'), v = document.createElement('span'), a = b('', () => {});
l.className = 'row'; l.style.fontSize = '15px'; l.setAttribute('role', 'status'); a.hidden = true; l.append(v, a); menu.querySelector('.row').after(l);
let ver = '';
function montre(m) {
  const T = { rien: '', cherche: ' · recherche d’une mise à jour…', ajour: ' · jeu à jour', erreur: ' · mise à jour impossible pour l’instant', charge: ` · version ${m.version} : ${m.p || 0} %`, prete: ` · version ${m.version} prête` };
  v.textContent = 'Version ' + ver + (T[m.etat] ?? '');
  a.hidden = !['ajour', 'erreur', 'prete'].includes(m.etat);
  a.textContent = m.etat === 'prete' ? 'Installer et relancer' : 'Vérifier à nouveau';
  a.onclick = m.etat === 'prete' ? J.installe : J.cherche;
}
J.surMaj(montre);
J.etat().then(e => { if (e) { ver = e.version; montre(e.maj); } });

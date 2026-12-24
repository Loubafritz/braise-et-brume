// Prépare la copie du jeu qui part dans l'installateur : même jeu, mais Three.js est embarqué au lieu de venir d'internet.
const fs = require('fs'), path = require('path');
const R = path.join(__dirname, '..'), S = path.join(R, 'sortie-jeu'), T = path.join(R, 'node_modules/three');
fs.rmSync(S, { recursive: true, force: true });
fs.cpSync(path.join(R, 'jeu'), S, { recursive: true });
fs.mkdirSync(path.join(S, 'three/jsm'), { recursive: true });
fs.copyFileSync(path.join(T, 'build/three.module.min.js'), path.join(S, 'three/three.module.min.js'));
fs.copyFileSync(path.join(T, 'LICENSE'), path.join(S, 'three/LICENSE'));
for (const d of ['postprocessing', 'shaders', 'math']) fs.cpSync(path.join(T, 'examples/jsm', d), path.join(S, 'three/jsm', d), { recursive: true });
const f = path.join(S, 'index.html'), a = fs.readFileSync(f, 'utf8');
const b = a.replace(/https:\/\/cdn\.jsdelivr\.net\/npm\/three@[\d.]+\/build\//, './three/').replace(/https:\/\/cdn\.jsdelivr\.net\/npm\/three@[\d.]+\/examples\/jsm\//, './three/jsm/').replace('</body>', '<script type="module" src="pc.js"></script>\n</body>');
if (b.includes('jsdelivr') || !b.includes('pc.js')) throw Error('index.html : remplacement raté');
fs.writeFileSync(f, b);
fs.copyFileSync(path.join(R, 'app/pc.js'), path.join(S, 'pc.js'));
console.log('jeu prêt dans sortie-jeu');

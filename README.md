# Braise et Brume

Un jeu d'action en cubes. Le monde s'est éteint : tu es une petite lampe qui marche encore. Traverse la brume, rallume les lampadaires.

## Installer (Windows)

1. Ouvre la page **Releases** de ce dépôt.
2. Télécharge `Braise-et-Brume-Setup-….exe` et lance-le.
3. Windows peut afficher « Windows a protégé votre ordinateur », car le setup n'est pas signé : clique sur **Informations complémentaires**, puis **Exécuter quand même**.

Le jeu cherche ses mises à jour au démarrage, les télécharge pendant que tu joues et les installe quand tu le fermes. Ta sauvegarde est gardée.

## Pour développer

- `jeu/` : le jeu (page web, sans compilation) ; `app/` : la fenêtre Windows et les mises à jour ; `outils/prepare.js` : assemble les deux.
- `npm ci` puis `npm start` pour lancer.
- Sortir une version : changer `version` dans `package.json` et envoyer sur `main`. GitHub fabrique le setup tout seul.

Le jeu en ligne à deux marche seulement dans la version web.

Three.js (licence MIT). Polices Jersey 15 et Alegreya Sans (SIL OFL 1.1).

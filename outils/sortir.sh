#!/bin/bash
# Sortir une version : outils/sortir.sh 2.4.0 "ce qui change" [dossier du jeu à recopier]
set -e
cd "$(dirname "$0")/.."
[ -n "$3" ] && cp "$3"/*.{js,css,html} jeu/ && cp "$3/CLAUDE.md" jeu/NOTES.md
npm version "$1" --no-git-tag-version >/dev/null
node outils/prepare.js
git add -A
git commit -qm "$1 : $2" ${MSG:+-m "$MSG"}
git push origin main

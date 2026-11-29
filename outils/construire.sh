#!/bin/sh
# Bo'Cocon — préparation du site pour Cloudflare Pages.
#
# Réglages du projet Cloudflare Pages :
#   Commande de construction : sh outils/construire.sh
#   Répertoire de sortie     : dist
#
# On ne publie que les fichiers du site (les pages de la racine, css/, js/, assets/),
# jamais app.py (Streamlit), pages/ (sources des pages), outils/, CLAUDE.md, README.md.
set -e
cd "$(dirname "$0")/.."

# les pages de la racine doivent correspondre à pages/ (sinon : python3 outils/generer_pages.py)
python3 outils/generer_pages.py --verifier

rm -rf dist
mkdir dist
cp ./*.html dist/
cp -R css js assets dist/
echo "Site prêt dans dist/ :" $(find dist -type f | wc -l) "fichiers"

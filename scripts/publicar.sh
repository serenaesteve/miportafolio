#!/usr/bin/env bash
# Publica el portafolio en serenaesteve.com (guarda antes una copia de lo que hay)
set -euo pipefail
cd "$(dirname "$0")/.."
python3 scripts/build.py
WEB=/var/www/html/web
BK=/root/backups/web-$(date +%Y%m%d-%H%M%S)
mkdir -p "$BK"
cp -a "$WEB"/index.html "$WEB"/assets "$WEB"/avatar "$WEB"/js "$BK"/ 2>/dev/null || true
[ -d "$WEB/en" ] && cp -a "$WEB/en" "$BK"/
# Sin --delete: no se tocan serenagpt/, sgt/ ni Web-portafolios/
rsync -a dist/ "$WEB"/
echo "Publicado ✔  (copia anterior en $BK)"

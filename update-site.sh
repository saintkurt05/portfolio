#!/bin/sh
# Puts the current portfolio files live at https://kurt-encarnacion.pages.dev
# Only index.html, 404.html, robots.txt, sitemap.xml, balatro.js, lab3d.js, img/, files/ and sounds/ are uploaded.
set -e
cd "$(dirname "$0")"
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
cp -R index.html 404.html robots.txt sitemap.xml balatro.js lab3d.js img files sounds "$tmp/"
find "$tmp" -name .DS_Store -delete
npx --yes wrangler@latest pages deploy "$tmp" --project-name kurt-encarnacion --branch main

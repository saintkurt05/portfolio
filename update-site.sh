#!/bin/sh
# Puts the current portfolio files live at https://kurt-encarnacion.pages.dev
# Only index.html, 404.html, robots.txt, sitemap.xml, widgets.css, popups.css, motion.css, packet.css, content.js,
# site.js, hero.js, popups.js, motion.js, packet.js, balatro.js,
# lab3d.js, packet3d.js, fonts/, img/, files/, sounds/, pdfjs/, manuscripts/, research.css and
# research.js are uploaded, with the research pages built from manuscripts.js,
# plus _headers, the security rules that source/make-headers.mjs writes for this version of index.html.
set -e
cd "$(dirname "$0")"
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
cp -R index.html 404.html robots.txt sitemap.xml widgets.css popups.css motion.css packet.css content.js site.js hero.js popups.js motion.js packet.js research.css research.js balatro.js lab3d.js packet3d.js fonts img files sounds pdfjs manuscripts "$tmp/"
find "$tmp" -name .DS_Store -delete
node source/build-research.mjs --out "$tmp"
node source/make-headers.mjs "$tmp"
npx --yes wrangler@latest pages deploy "$tmp" --project-name kurt-encarnacion --branch main

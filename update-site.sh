#!/bin/sh
# Puts the current portfolio files live at https://kurt-encarnacion.pages.dev
# Only index.html, 404.html, robots.txt, sitemap.xml, widgets.css, content.js, site.js, balatro.js,
# lab3d.js, fonts/, img/, files/ and sounds/ are uploaded,
# plus _headers, the security rules that source/make-headers.mjs writes for this version of index.html.
set -e
cd "$(dirname "$0")"
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
cp -R index.html 404.html robots.txt sitemap.xml widgets.css content.js site.js balatro.js lab3d.js fonts img files sounds "$tmp/"
find "$tmp" -name .DS_Store -delete
node source/make-headers.mjs "$tmp"
npx --yes wrangler@latest pages deploy "$tmp" --project-name kurt-encarnacion --branch main

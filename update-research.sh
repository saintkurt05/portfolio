#!/bin/sh
# Optional: puts only the research pages on their own site, so they can live at research.yourdomain.com
# The main portfolio doesn't need this. Setup steps are in source/RESEARCH.md
set -e
cd "$(dirname "$0")"
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
node source/build-research.mjs --subdomain "$tmp"
npx --yes wrangler@latest pages deploy "$tmp" --project-name kurt-research --branch main

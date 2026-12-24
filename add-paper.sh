#!/bin/sh
# Makes a safe website copy of a paper in manuscripts/. Your original file isn't changed.
#   sh add-paper.sh "/path/to/paper.pdf" short-name last-page "Paper title" "Author names"
# last-page is the last page to show, usually the end of the references, so appendices with
# addresses, phone numbers, signatures or consent forms stay private.
set -e
[ $# -eq 5 ] || { sed -n '2,5p' "$0"; exit 1; }
here=$(cd "$(dirname "$0")" && pwd)
export DEVELOPER_DIR=/Library/Developer/CommandLineTools
mkdir -p "$here/manuscripts"
swift "$here/source/prepare-pdf.swift" "$1" "$here/manuscripts/$2.pdf" "$3" "$4" "$5"
echo "Now add its details to manuscripts.js"

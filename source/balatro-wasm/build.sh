#!/bin/sh
# Compiles Balatro Assist to WebAssembly and puts it inside ../../balatro.js.
#   sh build.sh <folder of the Balatro Assist repository>
# Needs zig (python3 -m pip install ziglang) and wasm-opt (npm i binaryen). Set ZIG and WASM_OPT if they are elsewhere.
set -e
game=$(cd "${1:?Which folder has balatro_assist_v2.c?}" && pwd)
cd "$(dirname "$0")"
tmp=$(mktemp -d); trap 'rm -rf "$tmp"' EXIT
${ZIG:-python3 -m ziglang} cc --target=wasm32-wasi -std=gnu99 -mcpu=mvp+bulk_memory+sign_ext+mutable_globals+nontrapping_fptoint -Oz -s -I . -include browser.h \
  -D_WASI_EMULATED_SIGNAL "$game/balatro_assist_v2.c" -lwasi-emulated-signal -o "$tmp/raw.wasm"
# asyncify lets the C program pause while it waits for a key, so the page never freezes
${WASM_OPT:-npx wasm-opt} "$tmp/raw.wasm" -Oz --enable-bulk-memory --enable-sign-ext --enable-mutable-globals --enable-nontrapping-float-to-int --asyncify \
  --pass-arg=asyncify-imports@env.wait_key,env.sleep_ms -o "$tmp/game.wasm"
node -e '
const fs = require("fs"), file = "../../balatro.js", js = fs.readFileSync(file, "utf8"), wasm = fs.readFileSync(process.argv[1]);
const next = js.replace(/const WASM = \x27[^\x27]*\x27/, () => `const WASM = \x27${wasm.toString("base64")}\x27`);
if (!/const WASM = \x27/.test(js)) throw Error("WASM line not found");
fs.writeFileSync(file, next); console.log(`balatro.js updated: ${wasm.length} bytes of WebAssembly`);' "$tmp/game.wasm"

// Writes _headers, the security rules Cloudflare Pages sends with every page.
// update-site.sh runs it on each upload: node source/make-headers.mjs <folder with index.html>
// The page's own scripts are allowed by fingerprint (SHA-256), so any script added by someone else won't run.
import { readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join } from 'node:path';
const dir = process.argv[2]; if (!dir) { console.error('Which folder?'); process.exit(1); }
const html = readFileSync(join(dir, 'index.html'), 'utf8');
if (/<[a-z][^>]*\son[a-z]+=["']/i.test(html.replace(/<(script|style)\b[\s\S]*?<\/\1>/gi, ''))) { console.error('index.html has an onclick-style attribute, which these rules block.'); process.exit(1); }
const own = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => `'sha256-${createHash('sha256').update(m[1]).digest('base64')}'`);
if (!own.length) { console.error('No scripts found in index.html'); process.exit(1); }
const csp = [
  "default-src 'none'",
  `script-src 'self' 'wasm-unsafe-eval' ${own.join(' ')}`,        // wasm: the C game
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com", // the page sets colors and sizes in style attributes
  "font-src https://fonts.gstatic.com data:",
  "img-src 'self' data: blob:", "media-src 'self'", "connect-src 'self'",
  "base-uri 'none'", "form-action 'self'", "frame-ancestors 'none'"
].join('; ');
writeFileSync(join(dir, '_headers'), `/*
  Content-Security-Policy: ${csp}
  X-Frame-Options: DENY
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=(), usb=()
  Strict-Transport-Security: max-age=31536000
  Cross-Origin-Opener-Policy: same-origin

# PDFs open in the browser's own viewer, which needs the page rules left out
/files/*
  ! Content-Security-Policy
`);
console.log(`_headers written: ${own.length} page scripts allowed`);

// Shows the site on this computer only: node source/preview.mjs, then open http://127.0.0.1:8378/
// Serves just the website's own files. Everything else, such as .env, returns 404.
import http from 'node:http';
import { readFileSync, statSync } from 'node:fs';
import { join, normalize, extname } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('..', import.meta.url));
const pages = ['index.html', '404.html', 'widgets.css', 'popups.css', 'motion.css', 'packet.css', 'content.js', 'site.js', 'hero.js', 'popups.js', 'motion.js', 'packet.js', 'research.css', 'research.js', 'balatro.js', 'lab3d.js', 'packet3d.js'], folders = ['img', 'files', 'sounds', 'fonts', 'pdfjs', 'manuscripts', 'research'];
const types = {'.html':'text/html; charset=utf-8', '.js':'text/javascript', '.css':'text/css', '.webp':'image/webp', '.jpg':'image/jpeg', '.png':'image/png', '.pdf':'application/pdf', '.mp3':'audio/mpeg', '.woff2':'font/woff2'};
http.createServer((req, res) => {
  try {
    let p = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname)).replace(/^\/+/, '');
    if (p === '' || p.endsWith('/')) p += 'index.html';
    const type = types[extname(p)];
    if (!type || p.split('/').some(s => s.startsWith('.')) || !(pages.includes(p) || folders.includes(p.split('/')[0]) && p.includes('/')) || !statSync(join(root, p)).isFile()) throw 0;
    const body = readFileSync(join(root, p));
    res.writeHead(200, {'Content-Type': type, 'Cache-Control': 'no-store'}); res.end(body);
  } catch { res.writeHead(404); res.end('Not found'); }
}).listen(8378, '127.0.0.1', () => console.log('http://127.0.0.1:8378/'));

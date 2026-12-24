// The manuscript viewer: draws the PDF with pdf.js (Mozilla, Apache 2.0), one page at a time as you scroll.
import * as pdfjs from './pdfjs/pdf.min.js';
pdfjs.GlobalWorkerOptions.workerSrc = new URL('./pdfjs/pdf.worker.min.js', import.meta.url).href;
const $ = id => document.getElementById(id), view = $('view'), box = $('pages'), where = $('where'), prog = $('prog');
const ZOOM = [1, 1.25, 1.5, 2, 2.5], still = matchMedia('(prefers-reduced-motion:reduce)').matches;
let doc, zoom = 0, now = 1, sheets = [], shape = 1.4142, run = 0;
const width = () => Math.min(box.clientWidth - (box.clientWidth < 600 ? 16 : 48), 900) * ZOOM[zoom];

async function draw(s) {
  if (s.busy || s.done === run) return; s.busy = true; const mine = run;
  try {
    const page = await doc.getPage(s.n), base = page.getViewport({scale:1}), scale = width() / base.width, vp = page.getViewport({scale});
    const dpr = Math.min(devicePixelRatio || 1, 2, Math.sqrt(16e6 / (vp.width * vp.height)));
    s.el.style.setProperty('--shape', base.width + '/' + base.height);
    const cv = document.createElement('canvas'); cv.width = vp.width * dpr; cv.height = vp.height * dpr;
    await page.render({canvas:cv, canvasContext:cv.getContext('2d'), viewport:vp, transform:dpr === 1 ? null : [dpr, 0, 0, dpr, 0, 0]}).promise;
    const words = document.createElement('div'); words.className = 'textLayer'; words.style.setProperty('--total-scale-factor', scale);
    await new pdfjs.TextLayer({textContentSource:await page.getTextContent(), container:words, viewport:vp}).render();
    if (mine === run && s.near) { s.el.replaceChildren(cv, words); s.done = run; s.el.classList.add('on'); }
  } catch (e) { if (mine === run) s.el.innerHTML = '<p class="ms-msg">This page didn’t load. Use Open PDF instead.</p>'; }
  s.busy = false; if (s.near && s.done !== run && mine !== run) draw(s);
}
function mark() {
  const mid = box.scrollTop + box.clientHeight * .4; let n = 1;
  for (const s of sheets) if (s.el.offsetTop <= mid) n = s.n; else break;
  now = n; where.textContent = `Page ${n} of ${sheets.length}`;
  prog.style.transform = `scaleX(${Math.min(1, box.scrollTop / Math.max(1, box.scrollHeight - box.clientHeight))})`;
  view.querySelector('[data-step="-1"]').disabled = n === 1; view.querySelector('[data-step="1"]').disabled = n === sheets.length;
}
function resize() {   // keep the same place on the same page
  const s = sheets[now - 1], part = s ? (box.scrollTop - s.el.offsetTop) / s.el.offsetHeight : 0;
  run++; box.style.setProperty('--w', width() + 'px');
  if (s) box.scrollTop = s.el.offsetTop + part * s.el.offsetHeight;
  sheets.forEach(x => x.near && draw(x)); mark();
  view.querySelector('[data-zoom="-1"]').disabled = zoom === 0; view.querySelector('[data-zoom="1"]').disabled = zoom === ZOOM.length - 1;
}
try {
  doc = await pdfjs.getDocument({url:view.dataset.pdf, isEvalSupported:false}).promise;
  const first = (await doc.getPage(1)).getViewport({scale:1}); shape = first.width + '/' + first.height;
  box.replaceChildren(...Array.from({length:doc.numPages}, (_, i) => {
    const el = document.createElement('div'); el.className = 'ms-sheet'; el.setAttribute('role', 'group'); el.setAttribute('aria-label', 'Page ' + (i + 1)); el.style.setProperty('--shape', shape);
    sheets.push({n:i + 1, el, near:false, done:-1}); return el;
  }));
  const eye = new IntersectionObserver(es => es.forEach(e => {
    const s = sheets[[...box.children].indexOf(e.target)]; s.near = e.isIntersecting;
    if (s.near) draw(s); else if (s.done > -1) { s.el.replaceChildren(); s.done = -1; s.el.classList.remove('on'); }   // far pages are cleared to save memory
  }), {root:box, rootMargin:'900px 0px'});
  resize(); sheets.forEach(s => eye.observe(s.el));
  box.addEventListener('scroll', mark, {passive:true});
  let w = box.clientWidth, t; new ResizeObserver(() => { if (Math.abs(box.clientWidth - w) < 2) return; w = box.clientWidth; clearTimeout(t); t = setTimeout(resize, 150); }).observe(box);
  $('dark').disabled = false;
  view.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.step) box.scrollTo({top:sheets[Math.min(sheets.length, Math.max(1, now + +b.dataset.step)) - 1].el.offsetTop - 16, behavior:still ? 'instant' : 'smooth'});
    if (b.dataset.zoom) { zoom = Math.min(ZOOM.length - 1, Math.max(0, zoom + +b.dataset.zoom)); resize(); }
    if (b.id === 'dark') b.setAttribute('aria-pressed', box.classList.toggle('dark'));
  });
} catch (e) { console.warn(e); $('msg')?.replaceChildren('The viewer couldn’t open this paper. Use Open PDF or Download PDF instead.'); }

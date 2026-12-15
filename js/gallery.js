// Full gallery page: every photo and video from content.js, grouped by section, then by project.
// Nothing to edit here: add work to content.js (cards, photo wall, or EXTRA_WORK) and it shows up.
import { PLAYER, SKILLS, WALL, EXTRA_WORK } from './content.js';

const $ = (s) => document.querySelector(s);
const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const BADGES = { design: '★ My design', vector: '◇ Vector rework', before: 'Before', after: '✓ After' };

document.querySelectorAll('[data-player]').forEach((n) => { n.textContent = PLAYER[n.dataset.player] ?? ''; });
$('#year').textContent = new Date().getFullYear();

// ---- Collect every piece of media per project ----
const media = (src, extra = {}) => ({ src, video: /\.(mp4|webm)$/i.test(src), ...extra });
function fromCard(p) {
  const out = [];
  if (p.slides) p.slides.forEach((s) => { const o = typeof s === 'string' ? { src: s } : s; out.push(media(o.src, { badge: o.badge ?? p.badge })); });
  else if (p.image) out.push(media(p.image, { badge: p.badge }));
  if (p.hover) out.push(media(p.hover, { label: p.hoverLabel, badge: p.hoverBadge }));
  if (p.hoverVideo) out.push(media(p.hoverVideo, { label: p.hoverLabel, badge: p.hoverBadge }));
  return out;
}
function fromWall(w) {
  if (w.before) return [media(w.before, { badge: 'before' }), media(w.src, { badge: 'after' })];
  return [media(w.src, { label: w.more ? w.label : '' }), ...(w.more || []).map((m) => media(m.src, { label: m.label }))];
}
const groups = SKILLS.map((s) => {
  const projects = s.projects.map((p) => ({ title: p.title, meta: p.meta, text: p.text, items: fromCard(p) }));
  // A wall photo with the same title as a card joins that card's job instead of making a second one.
  for (const w of (WALL || []).filter((w) => (w.type || 'signs') === s.id)) {
    const same = projects.find((p) => p.title.toLowerCase() === w.caption.toLowerCase());
    if (same) same.items.push(...fromWall(w));
    else projects.push({ title: w.caption, text: w.note, items: fromWall(w) });
  }
  // Extra work: same title as a card or wall job = more photos of that job; otherwise a new job.
  for (const x of (EXTRA_WORK || []).filter((e) => e.type === s.id)) {
    const items = x.items.map((i) => (typeof i === 'string' ? media(i) : media(i.src, i)));
    const same = projects.find((p) => p.title.toLowerCase() === x.title.toLowerCase());
    // absorb: titles of card / wall jobs to fold into this one (their photos go first).
    const taken = projects.filter((p) => p !== same && (x.absorb || []).includes(p.title));
    if (same) { // joins the existing job, along with anything it absorbs
      same.items.push(...items, ...taken.flatMap((p) => p.items));
      taken.forEach((p) => projects.splice(projects.indexOf(p), 1));
      continue;
    }
    const at = taken.length ? projects.indexOf(taken[0]) : projects.length;
    const job = { title: x.title, meta: x.meta, text: x.text, items: [...taken.flatMap((p) => p.items), ...items] };
    taken.forEach((p) => projects.splice(projects.indexOf(p), 1));
    projects.splice(Math.min(at, projects.length), 0, job);
  }
  return { id: s.id, num: s.num, title: s.title, accent: s.accent, projects: projects.filter((p) => p.items.length) };
});

// ---- Render ----
const root = $('#gallery');
const flat = []; // every tile in page order, for the viewer
for (const g of groups) {
  const sec = document.createElement('section');
  sec.className = 'g-sec'; sec.dataset.type = g.id; sec.style.setProperty('--accent', g.accent);
  const count = g.projects.reduce((n, p) => n + p.items.length, 0);
  sec.innerHTML = `<h2 class="g-sec-title"><span class="g-num">${esc(g.num)}</span>${esc(g.title)}<span class="g-count">${count} photos &amp; clips</span></h2>`;
  for (const p of g.projects) {
    const art = document.createElement('article');
    art.className = 'g-proj';
    art.innerHTML = `<div class="g-proj-head"><h3>${esc(p.title)}</h3>${p.meta ? `<span class="g-meta">${esc(p.meta)}</span>` : ''}</div>`
      + (p.text ? `<p class="g-text">${esc(p.text)}</p>` : '') + '<ul class="g-grid"></ul>';
    const ul = art.querySelector('.g-grid');
    p.items.forEach((m) => {
      const idx = flat.length;
      flat.push({ ...m, project: p.title, type: g.id });
      const li = document.createElement('li');
      li.innerHTML = `<button type="button" data-i="${idx}" aria-label="${esc(p.title)}${m.label ? ': ' + esc(m.label) : ''}">`
        + (m.video ? `<video src="${esc(m.src)}#t=0.5" muted playsinline preload="metadata"></video><span class="g-play" aria-hidden="true">▶</span>`
                   : `<img src="${esc(m.src)}" alt="" loading="lazy">`)
        + (m.badge && BADGES[m.badge] ? `<span class="flair flair-${m.badge} on">${BADGES[m.badge]}</span>` : '')
        + (m.label ? `<span class="g-label">${esc(m.label)}</span>` : '') + '</button>';
      ul.append(li);
    });
    sec.append(art);
  }
  root.append(sec);
}

// ---- Filters ----
const filters = $('#filters');
const setFilter = (id) => {
  filters.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.f === id)));
  document.querySelectorAll('.g-sec').forEach((s) => { s.hidden = id !== 'all' && s.dataset.type !== id; });
  history.replaceState(null, '', id === 'all' ? location.pathname : '#' + id);
};
[{ id: 'all', title: 'All', accent: '' }, ...groups].forEach((g) => {
  const b = document.createElement('button');
  b.type = 'button'; b.dataset.f = g.id; b.textContent = g.id === 'all' ? 'All' : g.title;
  if (g.accent) b.style.setProperty('--accent', g.accent);
  b.addEventListener('click', () => setFilter(g.id));
  filters.append(b);
});
setFilter(groups.some((g) => '#' + g.id === location.hash) ? location.hash.slice(1) : 'all');

// ---- Viewer: arrows / keys / swipe step through what's currently shown ----
const viewer = document.createElement('div');
viewer.className = 'wall-viewer g-viewer'; viewer.hidden = true;
viewer.innerHTML = '<figure><div class="g-stage"></div><figcaption></figcaption></figure>'
  + '<button type="button" class="wv-prev" aria-label="Previous">‹</button><button type="button" class="wv-next" aria-label="Next">›</button>'
  + '<button type="button" class="wv-close" aria-label="Close">×</button>';
document.body.append(viewer);
let cur = 0;
const visible = () => flat.map((m, i) => i).filter((i) => !document.querySelector(`.g-sec[data-type="${flat[i].type}"]`).hidden);
const show = (i) => {
  cur = i; const m = flat[i], list = visible(), pos = list.indexOf(i);
  viewer.querySelector('.g-stage').innerHTML = m.video
    ? `<video src="${esc(m.src)}" controls autoplay muted loop playsinline></video>`
    : `<img src="${esc(m.src)}" alt="${esc(m.project)}">`;
  viewer.querySelector('figcaption').innerHTML = `<span class="wv-count">${pos + 1} / ${list.length}</span>${esc(m.project)}`
    + (m.label ? ` · ${esc(m.label)}` : '') + (m.badge && BADGES[m.badge] ? ` · ${BADGES[m.badge]}` : '');
};
const step = (d) => { const list = visible(), p = list.indexOf(cur); show(list[(p + d + list.length) % list.length]); };
const close = () => { viewer.hidden = true; viewer.querySelector('.g-stage').innerHTML = ''; document.body.classList.remove('viewer-open'); };
root.addEventListener('click', (e) => {
  const b = e.target.closest('[data-i]'); if (!b) return;
  show(+b.dataset.i); viewer.hidden = false; document.body.classList.add('viewer-open'); viewer.querySelector('.wv-close').focus();
});
viewer.addEventListener('click', (e) => {
  if (e.target.closest('.wv-prev')) return step(-1);
  if (e.target.closest('.wv-next')) return step(1);
  if (e.target.closest('video')) return;
  close();
});
addEventListener('keydown', (e) => {
  if (viewer.hidden) return;
  if (e.key === 'Escape') close(); else if (e.key === 'ArrowLeft') step(-1); else if (e.key === 'ArrowRight') step(1);
});
let sx = null, sy = 0;
viewer.addEventListener('touchstart', (e) => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
viewer.addEventListener('touchend', (e) => {
  if (sx === null) return; const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy; sx = null;
  if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) step(dx < 0 ? 1 : -1);
});

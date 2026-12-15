// Builds the page from content.js and wires scrolling to the 3D stage.
import { PLAYER, STATS, SKILLS, SHOW_ANIMATIONS, WALL } from './content.js';
import { createStage } from './stage.js';

gsap.registerPlugin(ScrollTrigger);
const $ = (sel, root = document) => root.querySelector(sel);
const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Credit flairs on card photos (content.js: badge / hoverBadge / { src, badge } slides).
const FLAIRS = { design: '★ My design', vector: '◇ Vector rework', before: 'Before', after: '✓ After' };
const slideOf = (s) => (typeof s === 'string' ? { src: s } : s);
const flair = (b, k) => (FLAIRS[b]
  ? `<span class="flair flair-${b}${k === 0 ? ' on' : ''}${k === 'alt' ? ' flair-alt' : ''}" data-k="${k}">${FLAIRS[b]}</span>` : '');

// ---------- Player text ----------
document.querySelectorAll('[data-player]').forEach((n) => { n.textContent = PLAYER[n.dataset.player] ?? ''; });
if (PLAYER.email) $('#contactEmail').href = 'mailto:' + PLAYER.email; else $('#contactEmail').remove();
$('#year').textContent = new Date().getFullYear();
for (const l of PLAYER.links || []) {
  $('#contactLinks').append(Object.assign(el('a', 'contact-item', `<span>Link</span><b>${esc(l.label)}</b>`), { href: l.url, target: '_blank', rel: 'noopener' }));
}

// ---------- Photo wall beside "Let's make something." ----------
// Wide photos take two columns, tall ones two rows, packed tight. Mouse: hovering a
// photo blows it up in place, growing away from the wall's edges. Tap / click / Enter
// opens it full screen with its caption.
const wall = $('#wall');
// In the viewer: arrows / ← → keys / swipe step through the photos.
const viewer = el('div', 'wall-viewer', '<figure><img alt=""><figcaption></figcaption></figure>'
  + '<button type="button" class="wv-prev" aria-label="Previous photo">‹</button>'
  + '<button type="button" class="wv-next" aria-label="Next photo">›</button>'
  + '<button type="button" class="wv-close" aria-label="Close">×</button>');
viewer.hidden = true;
document.body.append(viewer);
const WALL_LIST = WALL || [];
let viewIdx = 0;
// A photo's switch buttons: `before` gives Before / After; `more` adds extra shots after the main one.
const viewsOf = (w) => w.before ? [{ label: 'Before', src: w.before }, { label: 'After', src: w.src }]
  : w.more ? [{ label: w.label || 'Photo 1', src: w.src }, ...w.more] : [];
const showPhoto = (i, v = null) => {
  viewIdx = (i + WALL_LIST.length) % WALL_LIST.length;
  const w = WALL_LIST[viewIdx], views = viewsOf(w);
  const cur = views.length ? (v ?? views.findIndex((x) => x.src === w.src)) : -1;
  const shown = cur >= 0 ? views[cur] : { src: w.src };
  viewer.querySelector('img').src = shown.src;
  viewer.querySelector('img').alt = (cur >= 0 ? shown.label + ': ' : '') + w.caption;
  const sw = views.length ? `<span class="wv-ba" role="group" aria-label="Photos of this job">`
    + views.map((x, k) => `<button type="button" data-view="${k}" aria-pressed="${k === cur}">${esc(x.label)}</button>`).join('') + '</span>' : '';
  const note = w.note ? `<span class="wv-note">${esc(w.note)}</span>` : '';
  viewer.querySelector('figcaption').innerHTML = `<span class="wv-count">${viewIdx + 1} / ${WALL_LIST.length}</span>${esc(w.caption)}${sw}${note}`;
};
const closeViewer = () => { viewer.hidden = true; document.body.classList.remove('viewer-open'); };
viewer.addEventListener('click', (e) => {
  const vb = e.target.closest('[data-view]');
  if (vb) return showPhoto(viewIdx, +vb.dataset.view);
  if (e.target.closest('.wv-prev')) return showPhoto(viewIdx - 1);
  if (e.target.closest('.wv-next')) return showPhoto(viewIdx + 1);
  closeViewer();
});
addEventListener('keydown', (e) => {
  if (viewer.hidden) return;
  if (e.key === 'Escape') closeViewer();
  else if (e.key === 'ArrowLeft') showPhoto(viewIdx - 1);
  else if (e.key === 'ArrowRight') showPhoto(viewIdx + 1);
});
let swipeX = null, swipeY = 0;
viewer.addEventListener('touchstart', (e) => { swipeX = e.touches[0].clientX; swipeY = e.touches[0].clientY; }, { passive: true });
viewer.addEventListener('touchend', (e) => {
  if (swipeX === null) return;
  const dx = e.changedTouches[0].clientX - swipeX, dy = e.changedTouches[0].clientY - swipeY;
  swipeX = null;
  if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) { e.preventDefault(); showPhoto(viewIdx + (dx < 0 ? 1 : -1)); }
});
WALL_LIST.forEach((w, i) => {
  // The last tile is the doorway to the full gallery page (its photo is still in the gallery and the viewer).
  if (i === WALL_LIST.length - 1) {
    wall.append(el('li', 'wall-tile wall-more ' + (w.tall ? 'tall' : 'wide'),
      `<a href="gallery.html"><img src="${esc(w.src)}" alt="" loading="lazy"><span>Full gallery&nbsp;<b>→</b></span></a>`));
    return;
  }
  const li = el('li', 'wall-tile ' + (w.tall ? 'tall' : 'wide'), `<button type="button"><img src="${esc(w.src)}" alt="${esc(w.caption)}" loading="lazy">${w.before ? '<span class="wall-ba">Before / After</span>' : w.more ? `<span class="wall-ba">${w.more.length + 1} photos</span>` : ''}</button>`);
  li.querySelector('button').addEventListener('click', () => {
    showPhoto(i);
    viewer.hidden = false;
    document.body.classList.add('viewer-open');
    viewer.querySelector('.wv-close').focus();
  });
  li.addEventListener('pointerenter', () => {
    const t = li.getBoundingClientRect(), b = wall.getBoundingClientRect();
    const x = t.left - b.left < b.width * 0.25 ? '0%' : b.right - t.right < b.width * 0.25 ? '100%' : '50%';
    const y = t.top - b.top < b.height * 0.25 ? '0%' : b.bottom - t.bottom < b.height * 0.25 ? '100%' : '50%';
    li.style.transformOrigin = `${x} ${y}`;
  });
  wall.append(li);
});

// ---------- Stat bars on the character sheet ----------
const statRows = {};
for (const st of STATS) {
  const skill = SKILLS.find((s) => s.id === st.skill);
  const li = el('li', 'stat');
  if (skill) li.style.setProperty('--c', skill.accent);
  const segs = Array.from({ length: 10 }, (_, i) => `<i class="${i < st.value ? 'on' : ''}" style="--d:${i * 40}ms"></i>`).join('');
  const inner = `
    <span class="stat-label">${esc(st.label)}</span>
    <span class="stat-bar" role="meter" aria-valuemin="0" aria-valuemax="10" aria-valuenow="${st.value}" aria-label="${esc(st.label)} ${st.value} out of 10">${segs}</span>
    <span class="stat-val">${String(st.value).padStart(2, '0')}/10</span>
    <span class="stat-flag">${skill ? 'View job ▸' : ''}</span>`;
  if (skill) {
    const a = Object.assign(el('a', 'stat-link', inner), { href: '#' + skill.id });
    li.append(a);
    statRows[skill.id] = li;
  } else li.innerHTML = `<div class="stat-link static">${inner}</div>`;
  $('#stats').append(li);
}
requestAnimationFrame(() => $('#stats').classList.add('filled'));   // bars fill in on load

// ---------- HUD (top bar) ----------
const hudBars = {};
for (const s of SKILLS) {
  const a = Object.assign(el('a', 'hud-skill', `<span class="hud-name">${esc(s.short)}<em class="hud-pct">0%</em></span><span class="hud-bar"><i></i></span><span class="hud-pop" aria-hidden="true">Learned ✓</span>`), { href: '#' + s.id, title: s.title });
  a.style.setProperty('--c', s.accent);
  $('#hudSkills').append(a);
  hudBars[s.id] = { link: a, fill: $('i', a), pct: $('.hud-pct', a) };
}

// Skill points: one for each section (level) a visitor gets through
// (its animation, when those are on; otherwise its work). Shown in the top bar,
// on the character sheet and on the ending screen.
let jobs = 0;
const jobsText = () => `${jobs}/${SKILLS.length}`;
const showJobs = () => { for (const id of ['hudLv', 'sheetLv']) $('#' + id).textContent = jobsText(); };
showJobs();
const toast = $('#toast');
let toastTimer = 0;
// Phones: the toast sits in the top bar, over the name and the little skill bars (never the
// page or Hire me), and says "learned" so it doesn't read as the section you're in now.
function showToast(html, color) {
  toast.innerHTML = html;
  const bars = $('.hud-skills').getBoundingClientRect(), name = $('.nav-brand').getBoundingClientRect();
  if (bars.width) Object.assign(toast.style, { left: name.left + 'px', top: (bars.top + bars.height / 2) + 'px', width: (bars.right - name.left) + 'px' });
  toast.style.setProperty('--c', color);
  toast.classList.add('on');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.classList.remove('on'), 1800);
}
function unlock(s) {
  s.unlocked = true;
  jobs = Math.min(SKILLS.length, jobs + 1);
  showJobs();
  const hb = hudBars[s.cfg.id];
  hb.link.classList.add('done');
  hb.fill.style.width = '100%'; hb.pct.textContent = '100%';
  // "Skill learned!" drops in under the bar for a moment (phones get the toast instead)
  hb.link.classList.add('learned');
  clearTimeout(hb.popTimer); hb.popTimer = setTimeout(() => hb.link.classList.remove('learned'), 1800);
  const row = statRows[s.cfg.id];
  if (row) row.classList.add('done');
  showToast(`<b>${esc(s.cfg.short)} learned ✓</b>`, s.cfg.accent);
  $('#hud').classList.remove('bump'); void $('#hud').offsetWidth; $('#hud').classList.add('bump');
}

// ---------- Skill sections ----------
const main = $('#sections');
const secs = SKILLS.map((cfg) => {
  const section = el('section', 'svc');
  section.id = cfg.id;
  section.style.setProperty('--accent', cfg.accent);
  section.innerHTML = `
    <header class="svc-head"><div class="colorbar" aria-hidden="true"></div><div class="wrap">
      <span class="svc-num" aria-hidden="true"><small>Level</small><b>${esc(cfg.num)}</b></span>
      <div class="svc-titles">
        ${(() => {
          const st = STATS.find((x) => x.skill === cfg.id);
          if (!st) return '';
          const segs = Array.from({ length: 10 }, (_, k) => `<i class="${k < st.value ? 'on' : ''}" style="--d:${k * 60}ms"></i>`).join('');
          return `<div class="svc-level">
            <p class="svc-level-row"><span class="svc-level-k">Skill level</span>
              <span class="stat-bar" role="meter" aria-valuemin="0" aria-valuemax="10" aria-valuenow="${st.value}" aria-label="${esc(cfg.title)} skill ${st.value} out of 10">${segs}</span>
              <span class="svc-level-v">${String(st.value).padStart(2, '0')}/10</span></p>
            ${cfg.levelNote ? `<p class="svc-level-note">${esc(cfg.levelNote)}</p>` : ''}
          </div>`;
        })()}
        <h2 class="svc-title">${esc(cfg.title)}</h2>
      </div>
      <div class="svc-body">
        <p class="svc-blurb">${esc(cfg.blurb)}</p>
      </div>
    </div></header>
    ${SHOW_ANIMATIONS ? `<div class="anim" style="height:${cfg.scrollLength * 100}vh">
      <div class="anim-sticky">
        <div class="rail" aria-hidden="true"><div class="rail-fill"></div></div>
        <div class="anim-status">Loading…</div>
      </div>
    </div>` : ''}
    <div class="work"><div class="wrap">
      <div class="cards">
        ${cfg.projects.map((p, i) => `
          <article class="card crop${p.wide ? ' wide' : ''}${p.tall ? ' tall' : ''}">
            <div class="card-top"><span>Job <b>#${esc(cfg.num)}${String(i + 1).padStart(2, '0')}</b></span>${p.meta ? `<span class="card-meta">${esc(p.meta)}</span>` : ''}</div>
            <div class="card-media${p.image || p.slides ? (p.fit === 'whole' ? ' whole' : '') + (p.slides ? ' slideshow' : '') + (p.hover || p.hoverVideo ? ' has-alt' : '') : ' empty'}"${p.hover || p.hoverVideo ? ' tabindex="0" role="button" aria-pressed="false"' : ''}>${p.image || p.slides
              ? `${p.slides
                ? p.slides.map((s, k) => `<img class="slide${k ? '' : ' on'}" src="${esc(slideOf(s).src)}" alt="${esc(p.title)}, photo ${k + 1} of ${p.slides.length}" loading="lazy">${flair(slideOf(s).badge ?? p.badge, k)}`).join('')
                : `<img src="${esc(p.image)}" alt="${esc(p.title)}" loading="lazy">${flair(p.badge, 0)}`}${flair(p.hoverBadge, 'alt')}${p.hoverVideo
                ? `<video class="alt${p.hoverTall ? ' tall' : ''}" src="${esc(p.hoverVideo)}" muted loop playsinline preload="none" aria-label="${esc(p.title)}: ${esc(p.hoverLabel || 'video')}"></video>`
                : p.hover ? `<img class="alt" src="${esc(p.hover)}" alt="${esc(p.title)}: ${esc(p.hoverLabel || 'detail')}" loading="lazy">` : ''}${p.hover || p.hoverVideo
                ? `<span class="alt-tag" aria-hidden="true"><i class="hov">Hover</i><i class="tap">Tap</i> · ${p.hoverVideo ? '▶ ' : ''}${esc(p.hoverLabel || 'Detail')}</span>`
                : ''}`
              : '<i class="reg" aria-hidden="true"></i><span>Photo goes here · 3:2</span>'}</div>
            <div class="card-body">
              <h4>${esc(p.title)}</h4>
              <p>${esc(p.text)}</p>
              <ul class="tags">${(p.tags || []).map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
            </div>
          </article>`).join('')}
      </div>
    </div></div>`;
  main.append(section);

  return {
    cfg, section, p: 0, maxP: 0, unlocked: false, played: false,
    anim: $('.anim', section),
    work: $('.work', section),
    rail: $('.rail', section),
    fill: $('.rail-fill', section),
    status: $('.anim-status', section),
  };
});

// The hero is a 3D "section" too: the avatar on its podium.
const hero = {
  cfg: {
    id: 'hero', kind: 'avatar', avatar: PLAYER.avatar,
    shots: [
      // Frame the character (the room's parts are all named Room_*).
      { at: 'start', focus: /^(?!Room_)/, az: 18, el: 10, zoom: 1.0 },
      { at: 'end',   focus: /^(?!Room_)/, az: 40, el: 18, zoom: 1.2 },
    ],
    // Phones / portrait: a closer shot of the upper body with the posters behind,
    // instead of backing off to fit head to toe in the short slot.
    tallShots: [
      { at: 'start', center: [0, 1.6, 0], radius: 0.62, az: 8, el: 2, zoom: 1.0 },
      { at: 'end',   center: [0, 1.6, 0], radius: 0.62, az: 24, el: 6, zoom: 1.1 },
    ],
    phoneExposure: 1.45,   // the phone frame is small, so the night-shop lighting is lifted there
    glow: { base: 0.55, boosts: [] },
    // Fit the character into the empty slot beside (or above) the stat sheet, kept
    // below the top bars and on screen, so any window shape shows head to toe.
    safe: (W, H) => {
      const slot = $('.avatar-slot').getBoundingClientRect(), bar = $('.hero-bar').getBoundingClientRect();
      if (!slot.width || !slot.height) return null;
      const y = scrollY, pad = 12;
      const top = Math.max(slot.top + y, bar.bottom + y) + pad;
      const bottom = Math.min(slot.bottom + y, H) - pad;
      if (bottom - top < 120) return null;
      return { left: slot.left + pad, right: Math.min(slot.right, W) - pad, top, bottom };
    },
    offset: { wide: 0.23, tall: 0.22, tallZoom: 0.95 },   // fallback if the slot can't be measured
  },
  anim: $('#top'), p: 0,
};

// ---------- 3D stage ----------
let saved = null;
try { saved = localStorage.getItem('lite'); } catch {}
// No saved choice yet: guess. Low memory or few CPU cores usually means a weak GPU too.
const lite = saved !== null ? saved === '1'
  : !!((navigator.deviceMemory && navigator.deviceMemory <= 2) || (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 2));
const stage = createStage($('#stage'), { lite });
const liteBtn = $('#liteToggle');
const showLite = () => { liteBtn.textContent = 'Low graphics: ' + (stage.lite ? 'on' : 'off'); };
showLite();
liteBtn.onclick = () => {
  stage.setLite(!stage.lite); showLite();
  try { localStorage.setItem('lite', stage.lite ? '1' : '0'); } catch {}
};
window.__site = { stage, secs, hero };   // handy for debugging in the browser console
stage.load(hero);

gsap.to(hero, { p: 1, ease: 'none', scrollTrigger: { trigger: hero.anim, start: 'top top', end: 'bottom top', scrub: reducedMotion ? true : 0.5 } });
for (const s of secs) {
  if (SHOW_ANIMATIONS) gsap.to(s, {
    p: 1, ease: 'none',
    scrollTrigger: { trigger: s.anim, start: 'top top', end: 'bottom bottom', scrub: reducedMotion ? true : 1.2 },
  });
  ScrollTrigger.create({
    trigger: s.section, start: 'top center', end: 'bottom center',
    onToggle: ({ isActive }) => hudBars[s.cfg.id].link.classList.toggle('on', isActive),
  });
}

// Mouse movement: the character looks toward the pointer, and cameras sway slightly.
if (matchMedia('(pointer: fine)').matches && !reducedMotion) {
  addEventListener('pointermove', (e) => stage.setParallax((e.clientX / innerWidth) * 2 - 1, (e.clientY / innerHeight) * 2 - 1));
}

function updateOverlay(s) {
  if (s.state === 'error') { s.status.textContent = 'Animation unavailable'; s.status.classList.remove('hide'); return; }
  if (s.state !== 'ready') { s.status.textContent = 'Loading…'; s.status.classList.remove('hide'); return; }
  s.fill.style.height = (s.p * 100) + '%';
  const playing = auto && auto.s === s;
  s.status.textContent = playing ? 'Scroll to take over' : 'Keep scrolling';
  s.status.classList.toggle('hide', !playing && s.p > 0.02);
}

// ---------- Auto-play ----------
// When a visitor scrolls down into an animation, the page scrolls itself
// through it at the section's pace (speed ramps from content.js), holds on the
// last frame, then glides on to that section's projects. Any wheel, touch or
// key press hands control straight back to the visitor.
const AUTO_HOLD = 1.4;      // seconds to rest on the finished animation
const AUTO_GLIDE = 1.6;     // seconds to glide down to the projects
const easeInOut = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
let auto = null;

// Turn the pace list into a lookup: fraction of play time -> animation progress.
function buildPace(s) {
  const pace = (s.cfg.autoplay?.pace || [['start', 1], ['end', 1]])
    .map(([at, v]) => [typeof at === 'number' ? at : s.pOf(at), v]).sort((a, b) => a[0] - b[0]);
  const speed = (p) => {
    if (p <= pace[0][0]) return pace[0][1];
    for (let i = 1; i < pace.length; i++) {
      if (p <= pace[i][0]) {
        const [p0, v0] = pace[i - 1], [p1, v1] = pace[i];
        const k = p1 > p0 ? (p - p0) / (p1 - p0) : 1;
        return v0 + (v1 - v0) * k * k * (3 - 2 * k);
      }
    }
    return pace[pace.length - 1][1];
  };
  const N = 600, time = [0];
  for (let i = 1; i <= N; i++) time.push(time[i - 1] + (1 / N) / Math.max(0.05, speed((i - 0.5) / N)));
  const total = time[N];
  s.paceTable = time.map((t) => t / total);
}
function progressAt(s, f) {
  const T = s.paceTable, N = T.length - 1;
  let lo = 0, hi = N;
  while (hi - lo > 1) { const m = (lo + hi) >> 1; if (T[m] <= f) lo = m; else hi = m; }
  const k = T[hi] > T[lo] ? (f - T[lo]) / (T[hi] - T[lo]) : 0;
  return (lo + k) / N;
}

const pageTop = (node) => node.getBoundingClientRect().top + scrollY;
function startAuto(s) {
  if (!s.paceTable) buildPace(s);
  s.played = true;
  autoStarted = performance.now();
  auto = { s, phase: 'play', t0: autoStarted, from: scrollY };
}
// Trackpads keep sending scroll events for a moment after a flick; don't let
// that leftover momentum cancel the auto-play it just started.
let autoStarted = 0, suppressUntil = 0;
function stopAuto(e) {
  if (!auto) return;
  if (e && e.type === 'wheel' && performance.now() - autoStarted < 900) return;
  auto = null;
}
for (const ev of ['wheel', 'touchstart', 'mousedown']) addEventListener(ev, stopAuto, { passive: true });
addEventListener('keydown', (e) => { if (!e.ctrlKey && !e.metaKey && !e.altKey) stopAuto(e); });
// Jumping via a menu link scrolls past other animations: don't auto-play those.
document.addEventListener('click', (e) => {
  if (e.target.closest('a[href^="#"]')) suppressUntil = performance.now() + 2500;
  // Cards with a second photo: mouse users get it on hover; a tap (or click) flips it.
  const media = e.target.closest('.card-media.has-alt');
  if (media && matchMedia('(hover: none)').matches) toggleAlt(media);
});
document.addEventListener('keydown', (e) => {
  const media = e.target.closest?.('.card-media.has-alt');
  if (media && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); toggleAlt(media); }
});
function toggleAlt(media) {
  const on = media.classList.toggle('show-alt');
  media.setAttribute('aria-pressed', on);
  playClip(media, on);
}
// Cards with a hover video: it only downloads when first wanted, plays while shown, pauses after.
function playClip(media, on) {
  const v = media.querySelector('video.alt');
  if (!v) return;
  if (on) {
    v.addEventListener('playing', () => v.classList.add('ready'), { once: true });
    v.play().catch(() => {});
  } else v.pause();
}
document.querySelectorAll('.card-media.has-alt video.alt').forEach((v) => {
  const media = v.parentElement, card = media.closest('.card');
  card.addEventListener('mouseenter', () => { if (matchMedia('(hover: hover)').matches) playClip(media, true); });
  card.addEventListener('mouseleave', () => { if (!media.classList.contains('show-alt')) playClip(media, false); });
  media.addEventListener('focus', () => playClip(media, true));
  media.addEventListener('blur', () => { if (!media.classList.contains('show-alt')) playClip(media, false); });
});
// Slideshow cards: slow cross-fade to the next photo every few seconds, only while
// the card is on screen and not being hovered (the hover video covers it then).
document.querySelectorAll('.card-media.slideshow').forEach((media) => {
  const slides = [...media.querySelectorAll('img.slide')], card = media.closest('.card');
  if (slides.length < 2 || reducedMotion) return;
  let i = 0, visible = false, held = false;
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold: 0.25 }).observe(media);
  card.addEventListener('mouseenter', () => { held = true; });
  card.addEventListener('mouseleave', () => { held = false; });
  setInterval(() => {
    if (!visible || held || media.classList.contains('show-alt') || document.hidden) return;
    slides[i].classList.remove('on');
    i = (i + 1) % slides.length;
    slides[i].classList.add('on');
    media.querySelectorAll('.flair:not(.flair-alt)').forEach((f) => f.classList.toggle('on', f.dataset.k === String(i)));
  }, 4500);
});

function runAuto(now) {
  if (!auto) return;
  const s = auto.s, top = pageTop(s.anim), span = s.anim.offsetHeight - innerHeight;
  const t = (now - auto.t0) / 1000;
  if (auto.phase === 'play') {
    const f = Math.min(1, t / (s.cfg.autoplay?.seconds ?? 14));
    // Ease from wherever the visitor stopped onto the animation's first frame.
    const lead = Math.min(1, t / 0.8);
    const y = top + progressAt(s, f) * span;
    scrollTo({ top: auto.from + (y - auto.from) * easeInOut(lead), behavior: 'instant' });
    if (f >= 1 && lead >= 1) auto = { s, phase: 'hold', t0: now };
  } else if (auto.phase === 'hold') {
    if (t >= AUTO_HOLD) auto = { s, phase: 'glide', t0: now, from: scrollY };
  } else {
    const to = pageTop(s.work) - (parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 64);
    const k = Math.min(1, t / AUTO_GLIDE);
    scrollTo({ top: auto.from + (to - auto.from) * easeInOut(k), behavior: 'instant' });
    if (k >= 1) auto = null;
  }
}

// Start when someone scrolls down onto an animation's opening. Re-arm once
// they've left the section entirely, so coming back plays it again.
let lastY = scrollY;
function checkAuto(vh) {
  const down = scrollY > lastY + 0.5;
  lastY = scrollY;
  for (const s of secs) {
    const sr = s.section.getBoundingClientRect();
    if (sr.bottom < 0 || sr.top > vh) { if (!(auto && auto.s === s)) s.played = false; continue; }
    if (auto || reducedMotion || s.played || s.state !== 'ready' || !down || performance.now() < suppressUntil) continue;
    const r = s.anim.getBoundingClientRect();
    if (r.top < vh * 0.35 && r.top > -vh * 0.5 && s.p < 0.1) startAuto(s);
  }
}

// Level-up: each skill's HUD bar fills as far as you've scrolled through it.
function updateProgress(s, vh) {
  if (!SHOW_ANIMATIONS) {
    // No animation: progress = how much of the section's work has scrolled into view.
    const r = s.work.getBoundingClientRect();
    s.p = Math.max(0, Math.min(1, (vh - r.top) / Math.max(1, r.height)));
  } else if (s.state !== 'ready') return;
  if (s.p <= s.maxP) return;
  s.maxP = s.p;
  hudBars[s.cfg.id].fill.style.width = (s.maxP * 100) + '%';
  hudBars[s.cfg.id].pct.textContent = Math.round(s.maxP * 100) + '%';
  if (!s.unlocked && s.maxP > 0.97) unlock(s);
}

// How "backgrounded" a section's scene is: 0 while its animation fills the
// screen, rising to 1 (blurred + faded) as you scroll into its heading or its
// project cards, so the scene sits behind the whole section.
const stageEl = $('#stage');
let lastBg = -1;
function backgroundAmount(s, vh) {
  if (!SHOW_ANIMATIONS) {
    // Only the workroom: sharp at the top, easing back behind the page as you scroll past it.
    const k = Math.max(0, Math.min(1, scrollY / (hero.anim.offsetHeight * 0.75)));
    return k * k * (3 - 2 * k);
  }
  if (s === hero || !s) return 0;
  const r = s.anim.getBoundingClientRect();
  const out = r.top > 0 ? r.top / vh : r.bottom < vh ? (vh - r.bottom) / vh : 0;
  const k = Math.min(1, out / 0.45);
  return k * k * (3 - 2 * k);
}
// The blur/fade eases toward its target instead of jumping (e.g. going from
// the sharp hero straight into a section's blurred heading).
const fadeEl = $('.stage-fade');
let shownBg = 0, lastT = performance.now();
function setBackground(target) {
  const now = performance.now(), dt = Math.min(0.1, (now - lastT) / 1000); lastT = now;
  shownBg += (target - shownBg) * (1 - Math.exp(-dt / 0.22));
  if (Math.abs(target - shownBg) < 0.002) shownBg = target;
  const bg = shownBg;
  if (Math.abs(bg - lastBg) < 0.004 && bg !== target) return;
  if (bg === lastBg) return;
  lastBg = bg;
  const blur = bg > 0.01 && !stage.lite ? `blur(${(bg * 14).toFixed(1)}px)` : '';
  const dim = (1 - bg * 0.72).toFixed(3);                    // fades toward the dark page, so light text stays readable
  stageEl.style.filter = blur;
  stageEl.style.opacity = dim;
  // The fade layer's own opacity runs the dissolve, so it gets dimmed via filter.
  fadeEl.style.filter = `${blur} opacity(${dim})`;
}

// ---------- Main loop ----------
let noteShown = false;
function tick(now) {
  const vh = innerHeight;
  if (SHOW_ANIMATIONS) { runAuto(now); checkAuto(vh); }
  let active = null, best = 0;
  for (const s of SHOW_ANIMATIONS ? [hero, ...secs] : [hero]) {
    // A skill's scene belongs to its whole section (heading, animation, projects).
    const r = (s === hero ? s.anim : s.section).getBoundingClientRect();
    if (s !== hero && r.top < vh * 3 && r.bottom > -vh) stage.load(s);   // lazy-load as it gets close
    const visible = Math.min(r.bottom, vh) - Math.max(r.top, 0);
    if (visible > best) { best = visible; active = s; }
  }
  if (!SHOW_ANIMATIONS) active = hero;       // the workroom stays behind the whole page
  setBackground(backgroundAmount(active, vh));
  for (const s of secs) updateProgress(s, vh);
  if (active && active !== hero) updateOverlay(active);
  if (!noteShown && hero.state === 'ready') {
    noteShown = true;
    if (hero.placeholder) $('#avatarNote').textContent = 'Placeholder character';
  }
  document.body.classList.toggle('in-hero', SHOW_ANIMATIONS ? active === hero : hero.anim.getBoundingClientRect().bottom > vh * 0.5);
  stage.frame(active);
  requestAnimationFrame(tick);
}
requestAnimationFrame(tick);

// Section skill bars fill in when they scroll into view.
const levelIO = new IntersectionObserver((entries) => entries.forEach((e) => {
  if (e.isIntersecting) { e.target.classList.add('filled'); levelIO.unobserve(e.target); }
}), { threshold: 0.6 });
document.querySelectorAll('.svc-level').forEach((n) => levelIO.observe(n));

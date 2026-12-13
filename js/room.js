// The workroom behind the character on the character sheet: a dark, warm-lit
// sign/print shop. Wide-format printer, big work table, computer desk, vinyl
// rolls, pallets of paper, pegboard, neon. Built from simple shapes plus a few
// drawn-on textures (screens, posters, the print coming out of the printer).
// The character stands at the origin facing +Z; the camera looks from +Z/+X.
import * as THREE from 'three';

const M = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.8, metalness: 0, flatShading: true, ...o });
const B = (w, h, d) => new THREE.BoxGeometry(w, h, d);
const C = (rt, rb, h, n = 14) => new THREE.CylinderGeometry(rt, rb, h, n);
function put(parent, geo, mat, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) {
  const o = new THREE.Mesh(geo, mat); o.position.set(x, y, z); o.rotation.set(rx, ry, rz); parent.add(o); return o;
}
function group(parent, x = 0, y = 0, z = 0, ry = 0) {
  const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = ry; parent.add(g); return g;
}
function canvasTex(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  return t;
}
// Real artwork from images/room/. The page only re-renders when something changes,
// so a finished download nudges it with a resize event.
const texLoader = new THREE.TextureLoader();
function imageTex(url) {
  const t = texLoader.load(url, () => dispatchEvent(new Event('resize')));
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  return t;
}
const glowMat = (tex, strength = 0.9) => new THREE.MeshStandardMaterial({ color: 0x000000, emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: strength, roughness: 0.3 });
const printMat = (tex) => new THREE.MeshStandardMaterial({ map: tex, roughness: 0.55, side: THREE.DoubleSide });
const rnd = (n) => { const v = Math.sin(n * 91.7 + 17.3) * 43758.5453; return v - Math.floor(v); };

// ---------- Drawn textures ----------
const FONT = '"Archivo", "Arial Black", Impact, sans-serif';
function drawBanner(g, w, h) {                     // the print coming off the printer: a quiet dusk landscape, half printed
  const sky = g.createLinearGradient(0, 0, 0, h);
  sky.addColorStop(0, '#2B3346'); sky.addColorStop(0.7, '#5A4A4E'); sky.addColorStop(1, '#6E5548');
  g.fillStyle = sky; g.fillRect(0, 0, w, h);
  const ridge = (base, amp, seed, color) => {
    g.fillStyle = color; g.beginPath(); g.moveTo(0, h);
    for (let x = 0; x <= w; x += 16) g.lineTo(x, base + Math.sin(x * 0.006 + seed) * amp + Math.sin(x * 0.019 + seed * 2) * amp * 0.35);
    g.lineTo(w, h); g.fill();
  };
  ridge(h * 0.55, h * 0.12, 1, '#3A3A44'); ridge(h * 0.7, h * 0.09, 4, '#2A2A31'); ridge(h * 0.84, h * 0.06, 7, '#1D1D22');
  g.fillStyle = 'rgba(255,255,255,.05)'; for (let y = 0; y < h; y += 4) g.fillRect(0, y, w, 1);   // print banding
}
function drawSign(kind) {                           // sample signs on the left wall
  return (g, w, h) => {
    const fit = (text, weight, maxW, maxH) => { g.font = `${weight} 100px ${FONT}`; const s = Math.min(maxH, 100 * maxW / g.measureText(text).width); g.font = `${weight} ${s}px ${FONT}`; };
    g.textAlign = 'center'; g.textBaseline = 'middle';
    if (kind === 0) {           // brushed aluminum panel, cut-vinyl lettering
      const m = g.createLinearGradient(0, 0, w, h); m.addColorStop(0, '#B9BEC4'); m.addColorStop(0.5, '#DDE1E5'); m.addColorStop(1, '#A8ADB3');
      g.fillStyle = m; g.fillRect(0, 0, w, h);
      g.fillStyle = '#1B2A4A'; fit('HARDWARE', 900, w * 0.84, h * 0.4); g.fillText('HARDWARE', w / 2, h * 0.42);
      g.fillStyle = '#C8102E'; g.fillRect(w * 0.12, h * 0.68, w * 0.76, h * 0.07);
      for (const x of [0.05, 0.95]) for (const y of [0.1, 0.9]) { g.fillStyle = '#7A7F86'; g.beginPath(); g.arc(w * x, h * y, h * 0.03, 0, 7); g.fill(); }
    } else if (kind === 1) {    // oval cafe blade sign
      g.fillStyle = '#2E4A3A'; g.beginPath(); g.ellipse(w / 2, h / 2, w * 0.48, h * 0.46, 0, 0, 7); g.fill();
      g.strokeStyle = '#E8D9B5'; g.lineWidth = h * 0.03; g.beginPath(); g.ellipse(w / 2, h / 2, w * 0.42, h * 0.38, 0, 0, 7); g.stroke();
      g.fillStyle = '#E8D9B5'; fit('Café', 'italic 700', w * 0.6, h * 0.36); g.fillText('Café', w / 2, h * 0.47);
      fit('EST · 2019', 700, w * 0.36, h * 0.09); g.fillText('EST · 2019', w / 2, h * 0.72);
    } else if (kind === 2) {    // safety sign
      g.fillStyle = '#F4F3EF'; g.fillRect(0, 0, w, h);
      g.fillStyle = '#FFC21A'; g.fillRect(0, 0, w, h * 0.42);
      g.fillStyle = '#141517'; fit('CAUTION', 900, w * 0.8, h * 0.28); g.fillText('CAUTION', w / 2, h * 0.22);
      fit('WET INK', 800, w * 0.72, h * 0.24); g.fillText('WET INK', w / 2, h * 0.68);
    } else {                    // shop's own sign
      g.fillStyle = '#141517'; g.fillRect(0, 0, w, h);
      g.fillStyle = '#FF4F00'; g.fillRect(0, h * 0.8, w, h * 0.2);
      g.fillStyle = '#F4F3EF'; fit('SIGNS · PRINT · FAB', 900, w * 0.86, h * 0.34); g.fillText('SIGNS · PRINT · FAB', w / 2, h * 0.42);
    }
  };
}
// Layout-software window: menu bar, tool strip, panels. Returns the artboard box.
function designAppChrome(g, w, h) {
  g.fillStyle = '#1B1C1F'; g.fillRect(0, 0, w, h);
  g.fillStyle = '#2A2C31'; g.fillRect(0, 0, w, 22); g.fillRect(0, 22, 34, h); g.fillRect(w - 120, 22, 120, h);
  for (let i = 0; i < 9; i++) { g.fillStyle = i === 2 ? '#3B82F6' : '#4A4D55'; g.fillRect(8, 34 + i * 26, 18, 18); }
  for (let i = 0; i < 7; i++) { g.fillStyle = '#3A3D44'; g.fillRect(w - 112, 34 + i * 24, 104, 16); }
  return { ax: 70, ay: 44, aw: w - 230, ah: h - 70 };
}
// Cut-file window: dark grid with a status line. Returns the artboard box.
function vectorAppChrome(g, w, h) {
  g.fillStyle = '#16171A'; g.fillRect(0, 0, w, h);
  g.strokeStyle = '#2A2D33'; g.lineWidth = 1;
  for (let x = 0; x < w; x += 24) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); }
  for (let y = 0; y < h; y += 24) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
  g.fillStyle = '#2A2C31'; g.fillRect(0, 0, w, 22);
  g.fillStyle = '#FFB800'; g.font = '700 13px monospace'; g.textAlign = 'left'; g.fillText('CUT FILE  ·  OK', 10, 16);
  return { ax: 90, ay: 40, aw: w - 180, ah: h - 62 };
}
// A monitor showing one of my real pieces open in a program: the window is drawn
// right away, the artwork drops onto its artboard when the image arrives.
function appScreenTex(chrome, url, { pad = 0.06, outline = '#3B82F6' } = {}) {
  const c = document.createElement('canvas'); c.width = 640; c.height = 380;
  const g = c.getContext('2d');
  const box = chrome(g, c.width, c.height);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  const img = new Image();
  img.onload = () => {
    const { ax, ay, aw, ah } = box;
    g.fillStyle = '#F4F3EF'; g.fillRect(ax, ay, aw, ah);
    const s = Math.min(aw * (1 - pad * 2) / img.width, ah * (1 - pad * 2) / img.height);
    const iw = img.width * s, ih = img.height * s, ix = ax + (aw - iw) / 2, iy = ay + (ah - ih) / 2;
    g.drawImage(img, ix, iy, iw, ih);
    g.strokeStyle = outline; g.lineWidth = 2; g.strokeRect(ix - 3, iy - 3, iw + 6, ih + 6);   // selection box
    g.fillStyle = '#F4F3EF';
    for (const [x, y] of [[ix - 3, iy - 3], [ix + iw + 3, iy - 3], [ix - 3, iy + ih + 3], [ix + iw + 3, iy + ih + 3]]) { g.fillRect(x - 4, y - 4, 8, 8); g.strokeRect(x - 4, y - 4, 8, 8); }
    t.needsUpdate = true; dispatchEvent(new Event('resize'));
  };
  img.src = url;
  return t;
}
function drawDesignApp(g, w, h) {                  // left monitor: layout software
  const { ax, ay, aw, ah } = designAppChrome(g, w, h);
  g.fillStyle = '#F4F3EF'; g.fillRect(ax, ay, aw, ah);
  g.fillStyle = '#006B54'; g.fillRect(ax, ay, aw, ah * 0.62);
  g.fillStyle = '#FFB800'; g.beginPath(); g.arc(ax + aw * 0.5, ay + ah * 0.32, ah * 0.2, 0, Math.PI * 2); g.fill();
  g.fillStyle = '#141517'; g.font = `900 ${ah * 0.13}px ${FONT}`; g.textAlign = 'center';
  g.fillText('MAIN ST.', ax + aw / 2, ay + ah * 0.8);
  g.strokeStyle = '#3B82F6'; g.lineWidth = 2; g.strokeRect(ax + aw * 0.28, ay + ah * 0.1, aw * 0.44, ah * 0.44);
}
function drawVectors(g, w, h) {                    // right monitor: cut file / bezier paths
  g.fillStyle = '#16171A'; g.fillRect(0, 0, w, h);
  g.strokeStyle = '#2A2D33'; g.lineWidth = 1;
  for (let x = 0; x < w; x += 24) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); }
  for (let y = 0; y < h; y += 24) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
  g.strokeStyle = '#FF4F00'; g.lineWidth = 4;
  g.beginPath(); g.moveTo(60, h - 60); g.bezierCurveTo(140, 30, 260, 40, 300, h / 2); g.bezierCurveTo(340, h - 40, 420, h - 30, w - 50, 60); g.stroke();
  g.fillStyle = '#F4F3EF';
  for (const [x, y] of [[60, h - 60], [300, h / 2], [w - 50, 60]]) g.fillRect(x - 5, y - 5, 10, 10);
  g.fillStyle = '#FFB800'; g.font = `700 16px monospace`; g.fillText('CUT  ·  1200 x 600 mm  ·  OK', 20, 26);
}
function drawPoster(kind) {
  return (g, w, h) => {
    if (kind === 0) {           // big circle, Swiss style
      g.fillStyle = '#EDE6D6'; g.fillRect(0, 0, w, h);
      g.fillStyle = '#FF4F00'; g.beginPath(); g.arc(w * 0.5, h * 0.42, w * 0.34, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#141517'; g.font = `900 ${w * 0.2}px ${FONT}`; g.fillText('PRINT', w * 0.08, h * 0.9);
    } else if (kind === 1) {    // hazard stripes + number
      g.fillStyle = '#141517'; g.fillRect(0, 0, w, h);
      g.save(); g.translate(0, h * 0.72); g.rotate(-0.5);
      for (let i = -4; i < 12; i++) { g.fillStyle = '#FFB800'; g.fillRect(i * 50, 0, 25, 300); }
      g.restore();
      g.fillStyle = '#F4F3EF'; g.font = `900 ${w * 0.55}px ${FONT}`; g.fillText('04', w * 0.06, h * 0.52);
    } else {                    // green arrow wayfinding
      g.fillStyle = '#006B54'; g.fillRect(0, 0, w, h);
      g.fillStyle = '#F4F3EF';
      g.beginPath(); g.moveTo(w * 0.2, h * 0.38); g.lineTo(w * 0.55, h * 0.38); g.lineTo(w * 0.55, h * 0.24); g.lineTo(w * 0.85, h * 0.45);
      g.lineTo(w * 0.55, h * 0.66); g.lineTo(w * 0.55, h * 0.52); g.lineTo(w * 0.2, h * 0.52); g.fill();
      g.font = `900 ${w * 0.13}px ${FONT}`; g.fillText('SHOP →', w * 0.1, h * 0.88);
    }
  };
}
function drawNeon(g, w, h) {
  g.clearRect(0, 0, w, h);
  const family = '"Segoe Script", "Brush Script MT", "Snell Roundhand", cursive';
  g.font = `italic 700 100px ${family}`;
  const text = 'Mangano';
  const size = Math.min(h * 0.68, 100 * (w * 0.8) / g.measureText(text).width);   // fit the width
  g.font = `italic 700 ${size}px ${family}`;
  g.textAlign = 'center'; g.textBaseline = 'middle';
  g.shadowColor = '#FF6A1A'; g.shadowBlur = 26; g.fillStyle = '#FFD2B0';
  g.fillText(text, w / 2, h * 0.44);
  g.shadowBlur = 14; g.fillText(text, w / 2, h * 0.44);
  g.lineWidth = 7; g.strokeStyle = '#FFD2B0'; g.beginPath(); g.moveTo(w * 0.22, h * 0.86); g.lineTo(w * 0.78, h * 0.86); g.stroke();
}
function drawGrid(g, w, h) {                       // self-healing cutting mat
  g.fillStyle = '#1D5E4A'; g.fillRect(0, 0, w, h);
  for (let i = 0; i <= 64; i++) {
    g.strokeStyle = i % 8 ? 'rgba(255,255,255,.12)' : 'rgba(255,255,255,.35)'; g.lineWidth = i % 8 ? 1 : 2;
    const x = (i / 64) * w, y = (i / 64) * h;
    g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke();
    g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke();
  }
}
function drawPegboard(g, w, h) {
  g.fillStyle = '#B48E62'; g.fillRect(0, 0, w, h);
  g.fillStyle = '#5E4430';
  for (let y = 12; y < h; y += 24) for (let x = 12; x < w; x += 24) { g.beginPath(); g.arc(x, y, 3.5, 0, Math.PI * 2); g.fill(); }
}
function drawPanel(g, w, h) {                       // printer control screen
  g.fillStyle = '#0B2B3F'; g.fillRect(0, 0, w, h);
  g.fillStyle = '#48C7FF'; g.font = `700 ${h * 0.28}px monospace`; g.fillText('PRINTING', 10, h * 0.4);
  g.fillStyle = '#1F5D80'; g.fillRect(10, h * 0.6, w - 20, h * 0.18);
  g.fillStyle = '#48C7FF'; g.fillRect(10, h * 0.6, (w - 20) * 0.62, h * 0.18);
}

export function buildRoom() {
  const room = new THREE.Group();

  const concrete = M(0x34353A, { roughness: 0.78, flatShading: false }), wallPaint = M(0x26282D), osb = M(0x8A7150),
    steel = M(0xA9AEB5, { metalness: 0.75, roughness: 0.35 }), blackMetal = M(0x1C1D20, { metalness: 0.5, roughness: 0.45 }),
    wood = M(0x9C6B3E), woodLight = M(0xB58A55), kraft = M(0xC4A173), paper = M(0xF1EFE8), plastic = M(0xE3E3DF),
    darkPlastic = M(0x2B2D32), screenOff = M(0x0D0E10, { roughness: 0.25 }), yellow = M(0xFFC21A), orange = M(0xFF4F00),
    rubber = M(0x151515);

  // ---- Shell: polished concrete floor, dark walls, OSB wainscot ----
  put(room, B(16, 0.1, 13), concrete, 0, -0.05, -0.5);
  put(room, B(16, 4.4, 0.14), wallPaint, 0, 2.2, -3.75);
  put(room, B(0.14, 4.4, 13), wallPaint, -5.5, 2.2, -0.5);
  put(room, B(16, 1.15, 0.04), osb, 0, 0.575, -3.66);
  put(room, B(0.04, 1.15, 13), osb, -5.41, 0.575, -0.5);
  put(room, C(0.05, 0.05, 16, 10), blackMetal, 0, 3.75, -3.55, 0, 0, Math.PI / 2);          // conduit along the top
  put(room, C(0.035, 0.035, 16, 10), steel, 0, 3.6, -3.58, 0, 0, Math.PI / 2);
  put(room, B(1.4, 0.02, 1.0), rubber, 0, 0.01, 0.1);                                         // anti-fatigue mat
  for (let i = 0; i < 6; i++) put(room, B(0.12, 0.004, 0.32), i % 2 ? yellow : rubber, -4.2 + i * 0.14 + 0.07, 0.004, -2.15, 0, 0, 0);

  // ---- Wide-format printer (back left) ----
  // Roland TrueVIS VG3-540 printer/cutter, the machine I print and contour-cut on,
  // modelled from a product photo: about 2.63 m wide and 1.32 m tall on its stand.
  // Slate-grey body with a black top deck, eight ink pouch trays across the top,
  // blue accent lines on both end caps, Roland badge over a clear window onto the
  // carriage, touch screen on the right end, and a black stand with a front take-up.
  const pr = group(room, -2.85, 0, -3.1);
  const slate = M(0x565A61, { roughness: 0.55, flatShading: false }), deck = M(0x1D1F22, { roughness: 0.5, flatShading: false });
  const standMat = M(0x151618, { roughness: 0.6 }), blue = M(0x2F7FD8, { roughness: 0.4, emissive: 0x0E2C55, emissiveIntensity: 0.4 });
  const glass = new THREE.MeshStandardMaterial({ color: 0xC9D3DC, roughness: 0.05, metalness: 0.1, transparent: true, opacity: 0.18 });
  // Stand: uprights, T-feet on casters, the black apron between the legs.
  for (const sx of [-1.02, 1.02]) {
    put(pr, B(0.1, 0.8, 0.12), standMat, sx, 0.48, -0.08);
    put(pr, B(0.12, 0.07, 0.78), standMat, sx, 0.1, 0.02);
    for (const sz of [-0.32, 0.36]) put(pr, C(0.035, 0.035, 0.04, 10), rubber, sx, 0.035, sz, Math.PI / 2);
  }
  put(pr, B(1.95, 0.3, 0.03), standMat, 0, 0.62, -0.06);                         // apron
  put(pr, B(0.2, 0.32, 0.28), standMat, 1.17, 0.66, 0.02);                       // box under the right end
  // Front take-up: three silver bars between black brackets.
  for (const sx of [-1.02, 1.02]) put(pr, B(0.06, 0.3, 0.24), standMat, sx, 0.3, 0.36);
  [[0.4, 0.3], [0.32, 0.42], [0.22, 0.38]].forEach(([y, z], i) =>
    put(pr, C(i === 1 ? 0.035 : 0.028, i === 1 ? 0.035 : 0.028, 2.0, 12), steel, 0, y, z, 0, 0, Math.PI / 2));
  // Body: slate shell under a black top deck.
  put(pr, B(2.0, 0.34, 0.5), slate, 0, 1.08, -0.06);
  put(pr, B(2.62, 0.06, 0.58), deck, 0, 1.29, -0.08);
  // Ink: eight pouch trays across the top deck, each with a colour tab, then a blank slot.
  [0xF4F3EF, 0x00AEEF, 0x7FD6F7, 0xFFE600, 0x2FB59A, 0xEC008C, 0xF59AC8, 0x111111].forEach((c, i) => {
    const x = -1.12 + i * 0.165;
    put(pr, B(0.15, 0.025, 0.3), M(0x0E0F10, { roughness: 0.4 }), x, 1.33, 0.02);
    put(pr, B(0.03, 0.006, 0.02), M(c, { roughness: 0.4 }), x - 0.05, 1.345, 0.16);
  });
  put(pr, B(0.15, 0.025, 0.3), M(0x0E0F10, { roughness: 0.4 }), -1.12 + 8 * 0.165, 1.33, 0.02);
  // End caps with their sloped fronts and blue accent lines.
  const capL = put(pr, B(0.33, 0.36, 0.6), slate, -1.145, 1.07, -0.04);
  put(pr, B(0.34, 0.012, 0.02), blue, -1.145, 1.2, 0.265);
  put(pr, B(0.33, 0.44, 0.62), slate, 1.145, 1.04, -0.03);                       // right end cap (taller, drops lower)
  put(pr, B(0.34, 0.012, 0.02), blue, 1.145, 1.13, 0.285);
  // Touch screen on the right end cap.
  put(pr, B(0.12, 0.08, 0.01), M(0x0A0B0D, { roughness: 0.15 }), 1.23, 1.18, 0.285);
  put(pr, new THREE.PlaneGeometry(0.1, 0.064), glowMat(canvasTex(256, 150, drawPanel), 0.6), 1.23, 1.18, 0.291);
  // Front: badge panel over a clear window onto the carriage, black platen lip below.
  put(pr, B(1.96, 0.1, 0.04), slate, 0, 1.2, 0.2);
  const logo = canvasTex(512, 96, (g, w, h) => {
    g.fillStyle = '#565A61'; g.fillRect(0, 0, w, h);
    g.fillStyle = '#E8EAEE';
    for (let i = 0; i < 3; i++) g.fillRect(w * 0.24, h * (0.32 + i * 0.13), w * 0.075, h * 0.07);
    g.font = `700 ${h * 0.5}px Arial, sans-serif`; g.textBaseline = 'middle'; g.fillText('Roland', w * 0.33, h * 0.52);
  });
  put(pr, new THREE.PlaneGeometry(0.62, 0.1), new THREE.MeshStandardMaterial({ map: logo, roughness: 0.5 }), -0.2, 1.2, 0.221);
  const vis = canvasTex(256, 32, (g, w, h) => {
    g.fillStyle = '#565A61'; g.fillRect(0, 0, w, h);
    g.fillStyle = '#9FC4F0'; g.font = `600 ${h * 0.6}px Arial, sans-serif`; g.textBaseline = 'middle'; g.fillText('TrueVIS VG3-540', 6, h / 2);
  });
  put(pr, new THREE.PlaneGeometry(0.22, 0.028), new THREE.MeshStandardMaterial({ map: vis, roughness: 0.5 }), 1.1, 1.155, 0.281);
  put(pr, B(1.96, 0.11, 0.01), glass, 0, 1.095, 0.2);                           // clear window
  const carriage = put(pr, B(0.2, 0.08, 0.1), M(0x9AA0A8, { metalness: 0.4, roughness: 0.4 }), 0, 1.1, 0.12); // print/cut carriage
  put(pr, B(1.96, 0.01, 0.02), steel, 0, 1.15, 0.13);                           // carriage rail
  put(pr, B(1.96, 0.06, 0.16), deck, 0, 1.0, 0.24, -0.5);                       // black platen lip, angled out
  put(pr, C(0.11, 0.11, 1.95, 20), paper, 0, 0.82, -0.36, 0, 0, Math.PI / 2);    // media roll at the back
  put(pr, C(0.03, 0.03, 2.1, 8), steel, 0, 0.82, -0.36, 0, 0, Math.PI / 2);
  // The print: a short, muted strip curling down off the platen into the basket.
  const banner = canvasTex(1024, 300, drawBanner);
  const curl = new THREE.CylinderGeometry(0.22, 0.22, 1.9, 24, 1, true, Math.PI * 0.5, Math.PI * 0.55);
  put(pr, curl, printMat(banner), 0, 0.72, 0.28, 0, 0, Math.PI / 2);

  // ---- Pallet of paper (front left) ----
  const pal = group(room, -4.3, 0, -0.9, 0.35);
  for (let i = 0; i < 5; i++) put(pal, B(1.1, 0.03, 0.14), woodLight, 0, 0.115, -0.36 + i * 0.18);
  for (const sx of [-0.45, 0, 0.45]) put(pal, B(0.1, 0.1, 0.9), woodLight, sx, 0.05, 0);
  let n = 0;
  for (let layer = 0; layer < 3; layer++) for (const sx of [-0.27, 0.27]) for (const sz of [-0.22, 0.22]) {
    if (layer === 2 && sx > 0 && sz > 0) continue;
    const b = put(pal, B(0.5, 0.28, 0.42), kraft, sx, 0.27 + layer * 0.285, sz, 0, (rnd(n++) - 0.5) * 0.08);
    put(b, B(0.2, 0.1, 0.002), paper, 0, 0, 0.212);                                            // box label
  }
  for (let i = 0; i < 4; i++) {                                                                // loose reams on top
    const r = put(pal, B(0.3, 0.055, 0.22), paper, 0.26, 0.85 + i * 0.058, 0.2, 0, (rnd(40 + i) - 0.5) * 0.3);
    put(r, B(0.302, 0.02, 0.222), [orange, M(0x3B82F6), yellow, M(0x10B981)][i], 0, 0, 0);
  }

  // ---- Vinyl rolls: wall rack on the left wall, plus a crate of upright rolls ----
  const vinyl = [0xE63946, 0xFFB800, 0x1D4ED8, 0x111111, 0xF5F5F5, 0x10B981, 0x7C3AED, 0xFF4F00, 0x0EA5E9];
  const metal = [M(0xC0C4CA, { metalness: 0.9, roughness: 0.2 }), M(0xD4AF37, { metalness: 0.9, roughness: 0.25 })];
  const vmat = vinyl.map((c) => M(c, { roughness: 0.4, flatShading: false }));
  [1.35, 1.82, 2.29].forEach((y, row) => {
    put(room, B(0.06, 0.05, 2.9), blackMetal, -5.4, y + 0.1, -1.75);
    for (let i = 0; i < 9; i++) {
      const m = (row === 1 && i % 4 === 1) ? metal[i % 2] : vmat[(i * 4 + row * 3) % vmat.length];
      const r = 0.07 + rnd(i + row * 9) * 0.03;
      put(room, C(r, r, 0.64, 18), m, -5.04, y, -3.05 + i * 0.32, 0, 0, Math.PI / 2);
      put(room, C(0.025, 0.025, 0.66, 8), darkPlastic, -5.04, y, -3.05 + i * 0.32, 0, 0, Math.PI / 2);   // core
    }
  });
  const crate = group(room, -4.75, 0, -2.15, 0.2);
  for (const [w, d, x, z] of [[0.9, 0.04, 0, -0.3], [0.9, 0.04, 0, 0.3], [0.04, 0.6, -0.45, 0], [0.04, 0.6, 0.45, 0]]) put(crate, B(w, 0.5, d), woodLight, x, 0.25, z);
  for (let i = 0; i < 10; i++) {
    const h = 0.8 + rnd(i + 70) * 0.3, r = 0.055 + rnd(i + 80) * 0.02;
    put(crate, C(r, r, h, 14), vmat[(i * 2 + 1) % vmat.length], -0.33 + (i % 5) * 0.165, h / 2 + 0.02, i < 5 ? -0.14 : 0.14,
      (rnd(i + 90) - 0.5) * 0.12, 0, (rnd(i + 95) - 0.5) * 0.14);
  }

  // ---- Left wall, nearer the camera: steel shelving, vinyl cutter, sample signs ----
  // Steel shelving unit against the wall (front faces into the room).
  const sh = group(room, -5.08, 0, 0.95, Math.PI / 2);
  const shelfSteel = M(0x3A3D44, { metalness: 0.55, roughness: 0.45 });
  for (const sx of [-0.8, 0.8]) for (const sz of [-0.26, 0.26]) put(sh, B(0.04, 2.15, 0.04), shelfSteel, sx, 1.075, sz);
  [0.12, 0.62, 1.12, 1.62, 2.1].forEach((y) => put(sh, B(1.64, 0.03, 0.56), shelfSteel, 0, y, 0));
  // Bottom: sign blanks (coroplast / ACM sheets) on edge.
  for (let i = 0; i < 9; i++) put(sh, B(0.015, 0.44, 0.5), [paper, M(0xC8CCD2, { metalness: 0.5, roughness: 0.4 }), M(0xF4F3EF)][i % 3], -0.7 + i * 0.03, 0.36, 0);
  for (let i = 0; i < 3; i++) put(sh, B(0.36, 0.36, 0.4), kraft, -0.2 + i * 0.4, 0.31, 0, 0, (rnd(i + 200) - 0.5) * 0.1);
  // Second shelf: ink and paint cans, a tub of squeegees.
  for (let i = 0; i < 7; i++) {
    const can = put(sh, C(0.07, 0.07, 0.18, 14), [M(0x00AEEF), M(0xEC008C), M(0xFFE600), M(0x1C1D20), steel][i % 5], -0.65 + i * 0.16, 0.73, 0.05);
    put(can, C(0.072, 0.072, 0.02, 14), steel, 0, 0.09, 0);
  }
  put(sh, B(0.3, 0.16, 0.22), M(0x1D4ED8), 0.55, 0.71, -0.1);
  // Third shelf: transfer tape and laminate rolls, standing.
  for (let i = 0; i < 6; i++) put(sh, C(0.09, 0.09, 0.3, 16), [M(0xD9C9A3), paper, M(0xD9C9A3)][i % 3], -0.62 + i * 0.25, 1.28, 0);
  // Top shelves: labelled bins, binders.
  for (let i = 0; i < 4; i++) {
    const bin = put(sh, B(0.34, 0.24, 0.44), [orange, M(0x3B82F6), yellow, M(0x10B981)][i], -0.55 + i * 0.37, 1.76, 0);
    put(bin, B(0.16, 0.06, 0.002), paper, 0, 0.02, 0.221);
  }
  for (let i = 0; i < 8; i++) put(sh, B(0.06, 0.3, 0.26), [M(0x1C1D20), M(0x7C3AED), M(0x1C1D20), M(0xE63946)][i % 4], -0.6 + i * 0.075, 2.27, 0, 0, 0, (i === 7 ? 0.25 : 0));

  // Vinyl cutter on its stand, with a roll loaded and a strip of weeded letters.
  const cu = group(room, -4.78, 0, 2.62, Math.PI / 2);
  for (const sx of [-0.62, 0.62]) { put(cu, B(0.05, 0.85, 0.05), blackMetal, sx, 0.43, 0); put(cu, B(0.05, 0.04, 0.5), blackMetal, sx, 0.02, 0); }
  put(cu, B(1.24, 0.04, 0.04), blackMetal, 0, 0.3, 0);
  put(cu, B(1.45, 0.2, 0.3), plastic, 0, 0.95, 0);
  for (const sx of [-0.68, 0.68]) put(cu, B(0.14, 0.26, 0.34), darkPlastic, sx, 0.98, 0);
  put(cu, B(1.2, 0.012, 0.02), steel, 0, 1.06, 0.13);
  put(cu, B(0.08, 0.1, 0.08), darkPlastic, 0.2, 1.08, 0.1);
  put(cu, C(0.07, 0.07, 1.1, 16), vmat[7], 0, 0.82, -0.2, 0, 0, Math.PI / 2);
  put(cu, B(1.1, 0.004, 0.45), vmat[7], 0, 0.86, 0.3, -0.5);

  // Sample signs on the wall: what the shop makes.
  //  [z, y, width, height, design: a drawSign kind or a photo of a real job, flattened]
  [[0.95, 2.78, 1.5, 0.42, 3], [2.3, 2.05, 0.9, 0.5, 0], [3.25, 2.7, 0.8, 0.55, 1]].forEach(([z, y, w, h, kind]) => {
    if (kind !== 1) put(room, B(0.025, h + 0.02, w + 0.02), blackMetal, -5.415, y, z);
    const map = typeof kind === 'string' ? imageTex(kind) : canvasTex(512, Math.round(512 * h / w), drawSign(kind));
    put(room, new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map, roughness: 0.5, transparent: kind === 1 }), -5.4, y, z, 0, Math.PI / 2, 0);
  });
  // Fire extinguisher and a wall clock: small things that make it a real shop.
  put(room, C(0.075, 0.075, 0.5, 14), M(0xC8102E, { roughness: 0.4, flatShading: false }), -5.3, 0.55, 3.0);
  put(room, B(0.06, 0.08, 0.06), blackMetal, -5.3, 0.84, 3.0);
  const clock = put(room, C(0.22, 0.22, 0.04, 28), M(0xF4F3EF), -5.4, 3.55, -1.75, 0, 0, Math.PI / 2);
  put(clock, B(0.03, 0.005, 0.14), M(0x141517), 0, -0.022, 0.05);
  put(clock, B(0.1, 0.005, 0.02), M(0x141517), 0, -0.022, -0.04);

  // ---- Big work table (behind, to the right) ----
  const tb = group(room, 1.85, 0, -1.05);
  put(tb, B(2.9, 0.08, 1.35), wood, 0, 0.92, 0);
  for (const sx of [-1.35, 1.35]) for (const sz of [-0.58, 0.58]) put(tb, B(0.08, 0.88, 0.08), steel, sx, 0.44, sz);
  put(tb, B(2.7, 0.04, 1.15), blackMetal, 0, 0.26, 0);
  for (let i = 0; i < 5; i++) put(tb, B(1.2, 0.012, 0.8), M(0xC8CCD2, { metalness: 0.6, roughness: 0.35 }), -0.6 + i * 0.03, 0.29 + i * 0.014, 0);  // ACM panels
  put(tb, B(1.8, 0.012, 1.05), new THREE.MeshStandardMaterial({ map: canvasTex(512, 300, drawGrid), roughness: 0.7 }), -0.35, 0.966, 0);
  const job = put(tb, B(0.9, 0.012, 0.55), M(0xF4F3EF), -0.45, 0.978, 0.05, 0, 0.12);          // sign being weeded
  put(job, B(0.62, 0.004, 0.12), M(0x006B54), 0, 0.008, -0.1);
  put(job, B(0.42, 0.004, 0.07), M(0xFF4F00), -0.08, 0.008, 0.08);
  put(tb, C(0.075, 0.075, 0.8, 18), vmat[0], 0.85, 1.035, -0.35, 0, 0, Math.PI / 2);           // roll on the table
  put(tb, B(1.2, 0.006, 0.05), steel, 0.2, 0.975, 0.45, 0, -0.08);                               // steel rule
  put(tb, B(0.14, 0.012, 0.09), M(0x1D4ED8), 0.55, 0.978, 0.2, 0, 0.5);                          // squeegee
  put(tb, B(0.15, 0.025, 0.035), yellow, 0.3, 0.98, 0.28, 0, -0.6);                              // utility knife
  const mug = put(tb, C(0.045, 0.04, 0.1, 14), M(0xFF4F00, { flatShading: false }), 1.15, 1.01, 0.3);
  put(mug, new THREE.TorusGeometry(0.03, 0.009, 6, 12), M(0xFF4F00), 0.05, 0, 0, 0, 0, Math.PI / 2);
  for (let i = 0; i < 6; i++) put(tb, B(0.42, 0.012, 0.3), paper, 1.05, 0.966 + i * 0.012, -0.25, 0, (rnd(i + 120) - 0.5) * 0.15);

  // Pegboard with tools on the wall behind the table
  const peg = group(room, 2.6, 1.85, -3.62);
  put(peg, B(2.2, 1.15, 0.03), new THREE.MeshStandardMaterial({ map: canvasTex(512, 268, drawPegboard), roughness: 0.85 }), 0, 0, 0);
  const tool = (x, y, rz, parts) => { const g = group(peg, x, y, 0.05); g.rotation.z = rz; for (const p of parts) put(g, ...p); };
  tool(-0.8, 0.05, 0, [[B(0.04, 0.34, 0.03), wood, 0, -0.05, 0], [B(0.15, 0.05, 0.05), steel, 0, 0.13, 0]]);          // hammer
  tool(-0.55, 0.0, 0.1, [[B(0.035, 0.32, 0.012), steel, 0, 0, 0], [new THREE.TorusGeometry(0.035, 0.012, 6, 10), steel, 0, 0.17, 0]]);  // wrench
  tool(-0.3, 0.02, 0, [[new THREE.TorusGeometry(0.06, 0.025, 8, 16), yellow, 0, 0, 0]]);                               // tape
  tool(0.1, 0.3, 0, [[B(0.75, 0.06, 0.04), yellow, 0, 0, 0], [B(0.06, 0.03, 0.045), M(0x7DD3FC), 0, 0, 0]]);          // level
  for (let i = 0; i < 4; i++) tool(0.0 + i * 0.13, -0.15, 0, [[B(0.03, 0.3, 0.03), orange, 0, 0, 0], [B(0.1, 0.03, 0.04), blackMetal, 0, 0.14, 0]]);  // clamps
  tool(0.7, -0.05, 0.4, [[B(0.025, 0.2, 0.01), steel, 0, 0.08, 0], [new THREE.TorusGeometry(0.035, 0.012, 6, 10), orange, 0, -0.04, 0]]);  // scissors
  tool(0.85, -0.05, -0.4, [[B(0.025, 0.2, 0.01), steel, 0, 0.08, 0], [new THREE.TorusGeometry(0.035, 0.012, 6, 10), orange, 0, -0.04, 0]]);

  // Neon on the wall above the printer
  const neonTex = canvasTex(1024, 300, drawNeon);
  put(room, new THREE.PlaneGeometry(2.3, 0.67), new THREE.MeshStandardMaterial({ color: 0x000000, map: neonTex, transparent: true, emissive: 0xffffff, emissiveMap: neonTex, emissiveIntensity: 1.6 }), -2.85, 2.42, -3.64);

  // Posters above the computer desk: my own band and album art
  //  [x, art width, art height, image]: each frame is cut to its art's shape
  [[-0.35, 0.64, 0.88, 'images/room/poster-rugg-road-race.jpg'], [0.6, 0.88, 0.88, 'images/room/poster-rugg-skull.jpg']]
    .forEach(([x, w, h, art]) => {
      put(room, B(w + 0.08, h + 0.08, 0.03), blackMetal, x, 2.2, -3.66);
      put(room, new THREE.PlaneGeometry(w, h), printMat(imageTex(art)), x, 2.2, -3.64);
    });

  // ---- Computer desk (against the back wall, right of you) ----
  const dk = group(room, 0.3, 0, -3.15, 0);
  put(dk, B(1.9, 0.05, 0.8), M(0x1E1F22), 0, 0.75, 0);
  for (const sx of [-0.9, 0.9]) put(dk, B(0.05, 0.73, 0.74), blackMetal, sx, 0.365, 0);
  // Screens: a logo I redrew, and a disc cut file I set up
  [[-0.37, 0.2, appScreenTex(designAppChrome, 'images/room/screen-quacky.jpg', { pad: 0.04 })],
   [0.37, -0.2, appScreenTex(vectorAppChrome, 'images/print-seismic-cd-cutfile.jpg', { pad: 0.08, outline: '#FF4F00' })]].forEach(([x, ry, tex]) => {
    const mon = group(dk, x, 1.12, -0.18, ry);
    put(mon, B(0.68, 0.42, 0.035), blackMetal, 0, 0, 0);
    put(mon, new THREE.PlaneGeometry(0.64, 0.38), glowMat(tex, 0.6), 0, 0, 0.019);
    put(mon, B(0.05, 0.26, 0.04), blackMetal, 0, -0.3, -0.04);
    put(mon, B(0.24, 0.015, 0.17), blackMetal, 0, -0.36, -0.02);
  });
  put(dk, B(0.46, 0.02, 0.15), darkPlastic, 0, 0.785, 0.12);
  put(dk, B(0.06, 0.02, 0.1), darkPlastic, 0.36, 0.785, 0.14);
  const tower = put(dk, B(0.22, 0.5, 0.46), blackMetal, 1.15, 0.25, -0.05);
  put(tower, B(0.005, 0.4, 0.012), M(0x000000, { emissive: 0x7C3AED, emissiveIntensity: 1.8 }), -0.112, 0, 0.2);
  put(tower, B(0.005, 0.4, 0.012), M(0x000000, { emissive: 0x00E5FF, emissiveIntensity: 1.8 }), -0.112, 0, 0.17);
  const chair = group(dk, 0.1, 0, 0.75, 0.5);
  put(chair, B(0.5, 0.08, 0.5), rubber, 0, 0.48, 0);
  put(chair, B(0.46, 0.62, 0.07), rubber, 0, 0.86, 0.25, -0.12);
  put(chair, C(0.03, 0.03, 0.42, 8), steel, 0, 0.25, 0);
  for (let i = 0; i < 5; i++) put(chair, B(0.04, 0.03, 0.3), blackMetal, Math.sin(i * 1.257) * 0.15, 0.04, Math.cos(i * 1.257) * 0.15, 0, i * 1.257, 0);

  // ---- Lights: pendants over the table and printer, warm and moody ----
  const shade = M(0x1C1D20, { metalness: 0.6, roughness: 0.4, side: THREE.DoubleSide });
  const bulb = M(0x000000, { emissive: 0xFFC98A, emissiveIntensity: 2.4, flatShading: false });
  for (const [x, z, power] of [[1.3, -1.05, 5], [2.5, -1.05, 5], [-2.7, -2.4, 4], [0.3, -2.6, 3]]) {
    put(room, C(0.006, 0.006, 1.5, 4), blackMetal, x, 3.6, z);
    put(room, new THREE.CylinderGeometry(0.06, 0.26, 0.22, 18, 1, true), shade, x, 2.75, z);
    put(room, new THREE.SphereGeometry(0.06, 12, 8), bulb, x, 2.66, z);
    const l = new THREE.PointLight(0xFFB36B, power, 7, 1.6); l.position.set(x, 2.55, z); room.add(l);
  }
  const neonGlow = new THREE.PointLight(0xFF6A1A, 2.5, 4, 1.8); neonGlow.position.set(-2.85, 2.4, -3.2); room.add(neonGlow);
  const screenGlow = new THREE.PointLight(0x6AA8FF, 1.4, 3, 1.8); screenGlow.position.set(0.3, 1.2, -2.6); room.add(screenGlow);

  // Name everything Room_* so the camera frames the character, not the room.
  room.traverse((o) => { if (o.isMesh) o.name = 'Room_' + (o.name || 'part'); });

  return {
    group: room,
    // Dark, foggy backdrop and dimmer fill light, so the room reads as a
    // warm-lit workshop at night rather than a bright studio.
    setupScene(scene) {
      const bg = new THREE.Color(0x15161A);
      scene.background = bg;
      scene.fog = new THREE.Fog(bg, 9, 20);
      scene.environmentIntensity = 0.35;
      scene.traverse((o) => {
        if (o.isHemisphereLight) { o.intensity *= 0.45; o.color.set(0xBFD0FF); o.groundColor.set(0x3A2E25); }
        else if (o.isDirectionalLight) o.intensity *= 0.8;
      });
    },
    update(t) {
      carriage.position.x = -0.02 + Math.sin(t * 0.9) * 0.85; // print/cut carriage sweeping behind the glass
    },
  };
}

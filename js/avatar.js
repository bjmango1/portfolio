// The character on the stat sheet: a podium (always), plus either the real
// hand-built low-poly character below, or a loaded model if content.js names one.
import * as THREE from 'three';
import { buildRoom } from './room.js';

const mat = (color, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.7, metalness: 0, flatShading: true, ...extra });

// A flattened tube that follows a curve: used for overall straps and for
// sculpted hair locks. `out(point)` says which way is "away from the body", so
// the flat side lies against it. With taper, it narrows to a point at the end.
function ribbonGeo(points, { width, thick, out, taper = true, segs = 28, radial = 10 }) {
  const curve = new THREE.CatmullRomCurve3(points);
  const pos = [], idx = [];
  const O = new THREE.Vector3(), S = new THREE.Vector3();
  for (let i = 0; i <= segs; i++) {
    const u = i / segs;
    const C = curve.getPointAt(u), T = curve.getTangentAt(u);
    O.copy(out(C)); O.addScaledVector(T, -O.dot(T)).normalize();
    S.crossVectors(T, O).normalize();
    let w = width, th = thick;
    if (taper) {
      const k = u < 0.12 ? 0.7 + 0.3 * (u / 0.12) : 1 - 0.72 * Math.pow((u - 0.12) / 0.88, 1.8);
      w *= k; th *= Math.max(0.25, k);
    }
    for (let j = 0; j < radial; j++) {
      const a = (j / radial) * Math.PI * 2;
      pos.push(C.x + S.x * Math.cos(a) * w / 2 + O.x * Math.sin(a) * th / 2,
               C.y + S.y * Math.cos(a) * w / 2 + O.y * Math.sin(a) * th / 2,
               C.z + S.z * Math.cos(a) * w / 2 + O.z * Math.sin(a) * th / 2);
    }
  }
  for (let i = 0; i < segs; i++) for (let j = 0; j < radial; j++) {
    const a = i * radial + j, b = i * radial + (j + 1) % radial, c = a + radial, d = b + radial;
    idx.push(a, c, b, b, c, d);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

// Hand-built low-poly "me", about 1.8 units tall: long, layered dark-brown hair
// with a center part, round wire glasses, black polo, brown work overalls with a
// tape measure on the bib, a squeegee in the side pocket and a spray bottle
// hanging from the hammer loop.
function buildPlayer() {
  const skin = mat(0xE6C2A6), skinSmooth = mat(0xE6C2A6, { flatShading: false }),
    hair = mat(0x241810, { roughness: 0.62, flatShading: false, side: THREE.DoubleSide }), hairInner = mat(0x120C08, { roughness: 0.65, flatShading: false, side: THREE.DoubleSide }),
    hairMid = mat(0x1D130C, { roughness: 0.62, flatShading: false }), hairLight = mat(0x34231A, { roughness: 0.55, flatShading: false }),
    hairFlat = mat(0x3B2A1F), polo = mat(0x1C1C1F), poloEdge = mat(0x2A2A2E),
    denim = mat(0x7A5230), denimDark = mat(0x5E3E24), thread = mat(0xD8A85E, { roughness: 0.8 }),
    boot = mat(0x1B1B1D, { roughness: 0.45 }), sole = mat(0x0E0E0F, { roughness: 0.8 }), lace = mat(0x3A3A3E),
    brass = mat(0xC9A24A, { metalness: 0.7, roughness: 0.35 }), wire = mat(0xB9BEC6, { metalness: 0.85, roughness: 0.25, flatShading: false }),
    dark = mat(0x16110E),
    yellow = mat(0xFFC21A, { roughness: 0.45 }), steel = mat(0xC3C7CD, { metalness: 0.7, roughness: 0.3 }),
    rubber = mat(0x111111, { roughness: 0.4 }), bottle = mat(0x2E86DE, { roughness: 0.25 }), orange = mat(0xFF4F00, { roughness: 0.45 });
  const add = (parent, geo, m, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) => {
    const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.rotation.set(rx, ry, rz); parent.add(o); return o;
  };
  const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
  const cyl = (rt, rb, h, n = 8) => new THREE.CylinderGeometry(rt, rb, h, n);

  const root = new THREE.Group();
  const body = new THREE.Group(); root.add(body);

  // Proportions: legs 0.1-0.95, torso 0.95-1.48, shoulders to 1.56, head ~1.7
  const tR = (y) => (0.175 + 0.025 * (y - 0.95) / 0.53) * 0.951;               // torso front surface at height y
  const TILT = 0.047;

  // Legs: loose overall legs (tapered, faceted), rolled cuffs, side pockets with
  // tan stitching, and work boots with a sole, toe cap and laces.
  for (const s of [-1, 1]) {
    const leg = add(root, cyl(0.084, 0.074, 0.82, 10), denim, s * 0.09, 0.555, 0);
    leg.scale.z = 1.08;
    add(root, box(0.003, 0.8, 0.004), thread, s * 0.172, 0.56, 0);             // outer seam
    add(root, cyl(0.081, 0.081, 0.06, 10), denimDark, s * 0.09, 0.165, 0);     // rolled cuff
    add(root, cyl(0.064, 0.07, 0.08, 10), boot, s * 0.09, 0.11, 0);            // boot shaft
    add(root, box(0.118, 0.1, 0.12), boot, s * 0.09, 0.075, -0.035);           // heel and ankle
    const vamp = new THREE.Group(); vamp.position.set(s * 0.09, 0.068, 0.058); vamp.rotation.x = 0.5; root.add(vamp);
    add(vamp, box(0.116, 0.05, 0.11), boot);                                     // sloped front, laces on top
    for (let k = 0; k < 4; k++) add(vamp, box(0.06, 0.005, 0.006), lace, 0, 0.0265, -0.04 + k * 0.022);
    const toe = add(root, new THREE.SphereGeometry(1, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2), boot, s * 0.09, 0.026, 0.1);
    toe.scale.set(0.058, 0.032, 0.06);                                           // low rounded toe cap
    add(root, box(0.13, 0.026, 0.3), sole, s * 0.09, 0.013, 0.035);             // sole
    const pocket = add(root, box(0.012, 0.16, 0.12), denimDark, s * 0.168, 0.82, 0.01);
    pocket.rotation.z = s * 0.06;
    add(root, box(0.004, 0.003, 0.11), thread, s * 0.176, 0.895, 0.01);          // pocket top stitch
  }
  add(root, box(0.1, 0.12, 0.15), denim, 0, 0.91, 0);                            // crotch
  // Hammer loop (left leg) with the spray bottle hanging through it
  add(root, new THREE.TorusGeometry(0.036, 0.008, 6, 14), denimDark, -0.2, 0.88, 0.03, Math.PI / 2);
  add(root, cyl(0.04, 0.043, 0.19, 12), bottle, -0.2, 0.74, 0.03);             // bottle body
  add(root, cyl(0.026, 0.04, 0.04, 12), bottle, -0.2, 0.855, 0.03);            // shoulder
  add(root, cyl(0.016, 0.016, 0.05, 8), mat(0xEEEEEE), -0.2, 0.885, 0.03);     // neck through the loop
  add(root, box(0.045, 0.05, 0.09), orange, -0.2, 0.93, 0.04);                 // trigger head
  add(root, box(0.022, 0.022, 0.035), orange, -0.2, 0.94, 0.1);                // nozzle
  add(root, box(0.016, 0.055, 0.016), orange, -0.2, 0.885, 0.075, 0.25);       // trigger
  // Squeegee tucked handle-down in the right side pocket, blade up
  add(root, cyl(0.014, 0.014, 0.2, 8), rubber, 0.19, 0.88, 0.01, 0, 0, -0.05);
  add(root, box(0.026, 0.032, 0.22), steel, 0.195, 0.99, 0.01, 0, 0, -0.05);
  add(root, box(0.016, 0.026, 0.22), rubber, 0.197, 1.015, 0.01, 0, 0, -0.05);

  // Torso: black polo under the overall bib
  const seg = (rt, rb, h) => new THREE.CylinderGeometry(rt, rb, h, 14, 1, false, Math.PI / 14);
  const chest = new THREE.Group(); chest.scale.z = 0.72; body.add(chest);       // flatter front-to-back
  const torso = add(chest, seg(0.2, 0.175, 0.53), polo, 0, 1.215, 0);
  add(chest, seg(0.186, 0.179, 0.13), denim, 0, 1.0, 0);                        // waistband
  add(chest, box(0.37, 0.004, 0.004), thread, 0, 1.06, tR(1.06) + 0.01);       // waistband stitch
  for (const s of [-1, 1]) add(chest, cyl(0.016, 0.016, 0.012, 10), brass, s * 0.17, 1.0, 0.06, 0, 0, Math.PI / 2); // hip buttons
  // Overall bib, up to the chest, sitting just in front of the shirt. Built in
  // its own tilted group so the pocket, stitching and tape measure follow it.
  const bz = tR(1.23) + 0.018;
  const bib = new THREE.Group(); bib.position.set(0, 1.23, bz); bib.rotation.x = TILT; chest.add(bib);
  add(bib, box(0.27, 0.36, 0.03), denim);                                       // bib (1.05 - 1.41)
  add(bib, box(0.12, 0.1, 0.015), denimDark, 0.05, 0.04, 0.02);                 // bib pocket
  const st = 0.0035, fz = 0.0165;                                               // stitch size, front face
  add(bib, box(0.25, st, st), thread, 0, 0.165, fz);
  for (const s of [-1, 1]) add(bib, box(st, 0.34, st), thread, s * 0.122, -0.005, fz);
  add(bib, box(0.11, st, st), thread, 0.05, 0.08, fz + 0.01);                   // pocket top
  for (const s of [-1, 1]) add(bib, box(st, 0.09, st), thread, 0.05 + s * 0.054, 0.04, fz + 0.01);
  add(chest, box(0.2, 0.22, 0.025), denim, 0, 1.19, -(tR(1.19) + 0.012), -TILT); // back panel
  // Tape measure clipped to the bib
  add(bib, box(0.08, 0.08, 0.045), yellow, -0.07, 0.04, 0.035);
  add(bib, box(0.045, 0.045, 0.01), rubber, -0.07, 0.04, 0.06);
  add(bib, box(0.028, 0.011, 0.014), steel, -0.07, -0.005, 0.058);             // tape tip
  // Straps: from the bib corners, up over the shoulders, crossing at the back
  const strapOut = (c) => new THREE.Vector3(c.x * 0.6, c.y - 1.3, c.z).normalize();
  for (const s of [-1, 1]) {
    const pts = [[0.105, 1.38, 0.212], [0.11, 1.46, 0.18], [0.115, 1.515, 0.108], [0.12, 1.55, 0.03],
      [0.12, 1.545, -0.05], [0.115, 1.5, -0.135], [0.09, 1.42, -0.192], [0.03, 1.29, -0.203]]
      .map(([x, y, z]) => new THREE.Vector3(s * x, y, z));
    add(chest, ribbonGeo(pts, { width: 0.048, thick: 0.014, out: strapOut, taper: false }), denim);
    add(chest, cyl(0.018, 0.018, 0.012, 10), brass, s * 0.105, 1.385, bz + 0.022, Math.PI / 2 + TILT); // button
  }
  add(chest, seg(0.08, 0.2, 0.08), polo, 0, 1.52, 0);                           // sloped shoulders
  add(chest, new THREE.TorusGeometry(0.068, 0.016, 6, 20), polo, 0, 1.56, 0.01, Math.PI / 2 - 0.25); // collar band
  for (const s of [-1, 1]) {                                                    // collar points folded down
    const flap = add(body, box(0.07, 0.045, 0.008), poloEdge, s * 0.042, 1.548, 0.062, -1.05, s * 0.35, s * 0.55);
    flap.scale.z = 1;
  }
  add(chest, box(0.03, 0.1, 0.012), poloEdge, 0, 1.42, tR(1.42) + 0.006);     // placket
  for (const y of [1.45, 1.4]) add(chest, cyl(0.006, 0.006, 0.006, 8), mat(0x3A3A40), 0, y, tR(y) + 0.014, Math.PI / 2); // buttons
  add(body, cyl(0.052, 0.058, 0.12, 14), skinSmooth, 0, 1.58, 0);              // neck

  // Head: face, round wire glasses, long hair with a center part
  const head = new THREE.Group(); head.position.y = 1.7; head.scale.setScalar(0.9); body.add(head);
  const skull = add(head, new THREE.IcosahedronGeometry(0.165, 3), skinSmooth); skull.scale.set(0.95, 1.12, 1);
  add(head, box(0.035, 0.055, 0.04), skin, 0, -0.035, 0.162);                  // nose
  add(head, box(0.06, 0.012, 0.01), mat(0xC98F86), 0, -0.1, 0.152);            // mouth
  for (const s of [-1, 1]) {
    add(head, new THREE.SphereGeometry(0.017, 8, 6), dark, s * 0.058, 0.01, 0.148);           // eye
    add(head, box(0.065, 0.013, 0.012), hairFlat, s * 0.06, 0.06, 0.157, 0, 0, s * -0.08);     // brow
    add(head, new THREE.TorusGeometry(0.046, 0.005, 6, 20), wire, s * 0.062, 0.008, 0.178);    // lens rim
    add(head, box(0.005, 0.005, 0.16), wire, s * 0.11, 0.02, 0.1);                             // temple arm
  }
  add(head, box(0.032, 0.005, 0.005), wire, 0, 0.022, 0.18);                    // bridge

  // Hair. Crown: two smooth halves with a sliver of gap = the center part,
  // tipped back so the forehead shows.
  for (const s of [-1, 1]) {
    const half = add(head, new THREE.SphereGeometry(0.17, 24, 14, s < 0 ? -Math.PI / 2 : Math.PI / 2, Math.PI, 0, Math.PI * 0.56),
      hair, 0, 0.03, -0.01, -0.72, 0, 0);
    half.scale.set(0.97, 1.1, 1.0);
  }
  // Dark under-layer so no gaps show between the locks
  const OPEN = 0.95;
  const under = add(head, new THREE.CylinderGeometry(0.17, 0.19, 0.4, 32, 1, true, OPEN + 0.1, Math.PI * 2 - OPEN * 2 - 0.2),
    hairInner, 0, -0.17, -0.015);
  under.scale.set(1, 1, 0.92);

  // Sculpted locks: each one starts at the center part, sweeps over the skull
  // and falls in a soft S-curve. Front locks drape in front of the shoulders,
  // side locks rest on them, back locks are longest.
  const HA = 0.157, HB = 0.185, HC = 0.165;                    // skull radii (head-local)
  const rnd = (n) => { const v = Math.sin(n * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };
  const hairOut = (c) => new THREE.Vector3(c.x, (c.y + 0.02) * 0.6, c.z).normalize();
  const tones = [hair, hairMid, hairLight];
  const PHIS = Array.from({ length: 22 }, (_, i) => 0.92 + i * (3.13 - 0.92) / 21);
  let n = 0;
  for (const s of [-1, 1]) {
    PHIS.forEach((phi, i) => {
      n++;
      const r1 = rnd(n), r2 = rnd(n + 50), r3 = rnd(n + 99);
      const sp = Math.sin(phi), cp = Math.cos(phi);
      const scalp = (th, k) => new THREE.Vector3(s * HA * Math.sin(th) * sp * k, HB * Math.cos(th) * k, HC * Math.sin(th) * cp * k);
      const zp = HC * 0.85 * cp;
      const start = new THREE.Vector3(s * 0.004, HB * Math.sqrt(Math.max(0, 1 - (zp / HC) ** 2)) * 1.06, zp);
      const front = phi < 1.3, side = !front && phi < 2.1;
      const len = front ? 0.27 + r1 * 0.03 : side ? 0.19 + r1 * 0.03 : 0.28 + r1 * 0.04;
      const flare = side ? 1.14 : 1.12;                             // hang straight down, no kick-out
      const eq = scalp(Math.PI / 2, 1.16);
      const sw = (r2 - 0.5) * 0.03;                                 // a little individual sway
      const pts = [
        start,
        scalp(0.35, 1.12), scalp(0.85, 1.15),
        eq,
        new THREE.Vector3(eq.x * 1.08 + sw, -0.12, eq.z * 1.06 + (front ? 0.015 : 0)),
        new THREE.Vector3(eq.x * flare - sw * 0.5, -len * 0.72, eq.z * flare + (front ? 0.02 : 0)),
        new THREE.Vector3(eq.x * (flare - 0.03) + sw, -len, eq.z * (flare - 0.03) + (front ? 0.02 : 0) + (r3 - 0.5) * 0.015),
      ];
      const w = (front ? 0.072 : 0.095) + r2 * 0.022;
      add(head, ribbonGeo(pts, { width: w, thick: 0.042, out: hairOut }), tones[(i * 2 + (s > 0 ? 1 : 0) + (r3 > 0.7 ? 1 : 0)) % 3]);
    });
  }
  // Curtain bangs: from the part they lift off the forehead and sweep out to
  // the sides, framing the face. The ones nearest the middle are shortest
  // (ending by the eyes), each next one reaches further down and blends into
  // the front locks.
  const onHead = (dx, dy, dz, k) => {
    const d = new THREE.Vector3(dx, dy, dz).normalize();
    return new THREE.Vector3(HA * d.x * k, HB * d.y * k, HC * d.z * k);
  };
  for (const s of [-1, 1]) {
    for (let k = 0; k < 4; k++) {
      const a = k * 0.1, r = rnd(200 + k + (s > 0 ? 10 : 0));
      const all = [
        onHead(s * 0.03, 0.97, 0.25, 1.06),
        onHead(s * (0.1 + a * 0.4), 0.74 - a * 0.25, 0.68, 1.22),
        onHead(s * (0.38 + a), 0.44 - a * 0.45, 0.8, 1.22 + r * 0.03),
        onHead(s * (0.8 + a * 0.2), 0.1 - a * 0.35, 0.58, 1.18),
        onHead(s * 0.9, -0.32, 0.42, 1.16),
        onHead(s * 0.88, -0.68, 0.36, 1.14),
        new THREE.Vector3(s * 0.165, -0.24, 0.085),
      ];
      const pts = all.slice(0, 4 + k);
      add(head, ribbonGeo(pts, { width: 0.075 + r * 0.015, thick: 0.035, out: hairOut }), tones[(k + (s > 0 ? 2 : 0)) % 3]);
    }
  }
  // Arms: short black sleeves with a hem, tapered forearms, and relaxed hands
  // (palm toward the leg, fingers loosely curled, thumb forward).
  const arms = [];
  for (const s of [-1, 1]) {
    const arm = new THREE.Group(); arm.position.set(s * 0.25, 1.45, 0);
    add(arm, cyl(0.066, 0.06, 0.22, 12), polo, 0, -0.09, 0);
    add(arm, cyl(0.064, 0.064, 0.024, 12), poloEdge, 0, -0.19, 0);              // sleeve hem
    add(arm, cyl(0.046, 0.035, 0.42, 12), skin, 0, -0.4, 0);                     // arm down to the wrist
    const hand = new THREE.Group(); hand.position.set(0, -0.62, 0); arm.add(hand);
    add(hand, box(0.03, 0.075, 0.068), skin, 0, -0.015, 0);                      // palm
    for (let f = 0; f < 4; f++) {
      const len = [0.048, 0.054, 0.052, 0.042][f];
      add(hand, box(0.02, len, 0.0155), skin, -s * 0.008, -0.06 - len / 2 + 0.008, 0.024 - f * 0.0163, 0, 0, -s * 0.3);
    }
    add(hand, box(0.019, 0.046, 0.019), skin, -s * 0.012, -0.03, 0.042, 0.45, 0, -s * 0.25); // thumb
    arm.userData.side = s;
    body.add(arm); arms.push(arm);
  }

  return {
    root,
    update(t, dt, look) {
      const breathe = Math.sin(t * 2);
      body.position.y = breathe * 0.008;
      torso.scale.set(1 + breathe * 0.012, 1, 1 + breathe * 0.012);
      for (const a of arms) a.rotation.z = a.userData.side * (0.1 + breathe * 0.025);
      head.rotation.y += (look.x * 0.55 - head.rotation.y) * 0.1;
      head.rotation.x += (look.y * 0.25 - head.rotation.x) * 0.1;
      root.rotation.y = Math.sin(t * 0.35) * 0.18 + look.x * 0.12;
    },
  };
}

// Wrap a loaded avatar.glb: scale to height, stand it on the podium, play its idle clip.
function wrapGltf(gltf, { height = 1.8, turn = 0 }) {
  const model = gltf.scene;
  const root = new THREE.Group();
  model.rotation.y = turn * Math.PI / 180;
  root.add(model);
  const box = new THREE.Box3().setFromObject(model);
  const size = box.getSize(new THREE.Vector3());
  model.scale.setScalar(height / (size.y || 1));
  box.setFromObject(model);
  const c = box.getCenter(new THREE.Vector3());
  model.position.x -= c.x; model.position.z -= c.z; model.position.y -= box.min.y;
  model.traverse((o) => { if (o.isMesh) o.frustumCulled = false; });

  const mixer = new THREE.AnimationMixer(model);
  const clip = gltf.animations.find((a) => /idle/i.test(a.name)) || gltf.animations[0];
  if (clip) mixer.clipAction(clip).play();
  let headBone = null;
  model.traverse((o) => { if (!headBone && o.isBone && /head/i.test(o.name)) headBone = o; });

  return {
    root,
    update(t, dt, look) {
      mixer.update(dt);
      if (headBone) { headBone.rotation.y += look.x * 0.4; headBone.rotation.x += look.y * 0.15; }
      root.rotation.y = Math.sin(t * 0.35) * 0.18 + look.x * 0.12;
    },
  };
}

export async function buildAvatar(loader, cfg) {
  let rig = null, placeholder = false;
  if (cfg.model) try {
    const res = await fetch(cfg.model);
    if (res.ok) {
      const gltf = await loader.parseAsync(await res.arrayBuffer(), cfg.model.replace(/[^/]*$/, ''));
      rig = wrapGltf(gltf, cfg);
    }
  } catch (err) { console.warn(cfg.model + ' could not be loaded, using the built-in character', err); }
  if (!rig) rig = buildPlayer();
  // Standing on the shop floor in the workroom (js/room.js).
  rig.root.position.y = 0;
  const room = buildRoom();
  const group = new THREE.Group();
  group.add(room.group, rig.root);
  const update = (t, dt, look) => { rig.update(t, dt, look); room.update(t); };
  return { group, update, placeholder, setupScene: room.setupScene };
}

// The 3D side of the site: one renderer and canvas shared by every section.
// Each section gets its own scene, loaded on demand. The page tells us which
// section is on screen and how far it has been scrolled (0..1); we set the
// animation time, move the camera through that section's "shots", and render.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { buildAvatar } from './avatar.js';

// Backdrop behind every 3D scene: the same warm near-black as the page.
const PAPER = new THREE.Color(0x121214);
const DEG = Math.PI / 180;
const clamp01 = (x) => Math.min(1, Math.max(0, x));
const smooth = (x) => x * x * (3 - 2 * x);
const lerp = (a, b, k) => a + (b - a) * k;

export function createStage(canvas, { lite = false } = {}) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.setClearColor(PAPER, 1);

  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;   // soft studio reflections
  pmrem.dispose();

  const camera = new THREE.PerspectiveCamera(30, 1, 0.01, 100);

  // ---- Selective bloom: only materials that glow (emissive) get the bloom. ----
  // Pass 1 renders just the glowing parts (everything else black) and blurs them.
  // Pass 2 renders the normal scene and adds the blur on top.
  const bloomRender = new RenderPass(null, camera, null, new THREE.Color(0x000000), 1);
  const bloomPass = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.5, 0.35, 0);
  const bloomComposer = new EffectComposer(renderer);
  bloomComposer.renderToScreen = false;
  bloomComposer.addPass(bloomRender);
  bloomComposer.addPass(bloomPass);

  const mixPass = new ShaderPass(new THREE.ShaderMaterial({
    uniforms: { baseTexture: { value: null }, bloomTexture: { value: bloomComposer.renderTarget2.texture } },
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: 'uniform sampler2D baseTexture; uniform sampler2D bloomTexture; varying vec2 vUv; void main(){ gl_FragColor = texture2D(baseTexture, vUv) + texture2D(bloomTexture, vUv); }',
  }), 'baseTexture');
  mixPass.needsSwap = true;
  const finalRender = new RenderPass(null, camera);
  const finalComposer = new EffectComposer(renderer);
  finalComposer.addPass(finalRender);
  finalComposer.addPass(mixPass);
  finalComposer.addPass(new OutputPass());

  const blackMat = new THREE.MeshBasicMaterial({ color: 0x000000, side: THREE.DoubleSide });
  // Stand-in for meshes exported without materials (glTF's default is shiny white metal).
  const fallbackMat = new THREE.MeshStandardMaterial({ color: 0xc9ccd1, metalness: 0.4, roughness: 0.45, side: THREE.DoubleSide });

  const draco = new DRACOLoader().setDecoderPath('https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/libs/draco/gltf/');
  const loader = new GLTFLoader().setDRACOLoader(draco);

  // ---- Size / layout ----
  let W = 1, H = 1, layout = 'wide';
  function resize() {
    W = innerWidth; H = innerHeight;
    const coarse = matchMedia('(pointer: coarse)').matches;
    const dpr = lite ? 1 : Math.min(devicePixelRatio, coarse ? 1.5 : 2);
    renderer.setPixelRatio(dpr);
    renderer.setSize(W, H, false);
    for (const c of [bloomComposer, finalComposer]) { c.setPixelRatio(dpr); c.setSize(W, H); }
    camera.aspect = W / H;
    // Wide screens: captions on the left, so push the model right.
    // Tall screens: captions at the bottom, so lift the model up.
    layout = (W / H > 1.1 && W > 760) ? 'wide' : 'tall';
    camera.updateProjectionMatrix();
    dirty = true;
  }

  // ---- Loading ----
  function makeScene() {
    const scene = new THREE.Scene();
    scene.background = PAPER;
    scene.environment = envTex;
    scene.environmentIntensity = 0.6;
    scene.add(new THREE.HemisphereLight(0xffffff, 0xd8d4c8, 1.2));
    const key = new THREE.DirectionalLight(0xffffff, 2.2); key.position.set(3, 5, 4); scene.add(key);
    const rim = new THREE.DirectionalLight(0xffffff, 0.8); rim.position.set(-4, 3, -5); scene.add(rim);
    return scene;
  }

  function prepareMaterials(sec) {
    sec.glowMeshes = []; sec.plainMeshes = [];
    sec.model.traverse((o) => {
      if (!o.isMesh) return;
      o.frustumCulled = false;                      // scale-from-zero objects would otherwise pop
      const fix = (m) => {
        if (!m.name && m.metalness === 1 && !m.map) return fallbackMat;
        if (m.transparent) {
          m.depthWrite = false;                       // see-through film / scan plane sorting
          if (m.emissiveIntensity > 1.2) m.emissiveIntensity = 1.2;   // Blender strengths read much hotter here
        }
        return m;
      };
      o.material = Array.isArray(o.material) ? o.material.map(fix) : fix(o.material);
      const mats = Array.isArray(o.material) ? o.material : [o.material];
      const glows = mats.some((m) => m.emissive && m.emissiveIntensity * (m.emissive.r + m.emissive.g + m.emissive.b) > 0.05);
      (glows ? sec.glowMeshes : sec.plainMeshes).push(o);
    });
  }

  function setTime(sec, t) {
    for (const a of sec.actions) {
      a.paused = false; a.enabled = true;
      a.time = Math.min(t, a.getClip().duration - 1e-5);
    }
    sec.mixer.update(0);
  }

  // Box around the (visible) objects whose names match `focus`, at time t.
  const _tmp = new THREE.Box3();
  function boundsAt(sec, focus, t) {
    setTime(sec, t);
    sec.model.updateMatrixWorld(true);
    const box = new THREE.Box3();
    sec.model.traverse((o) => {
      if (!o.isMesh) return;
      if (focus && !focus.test(o.name)) return;
      if (Math.abs(o.matrixWorld.determinant()) < 1e-15) return;     // hidden (scaled to 0)
      _tmp.setFromObject(o); box.union(_tmp);
    });
    return box;
  }
  function boundsOverall(sec, focus) {
    const box = new THREE.Box3();
    for (let i = 0; i <= 16; i++) box.union(boundsAt(sec, focus, sec.timeAt(i / 16)));
    return box;
  }

  // Camera shots and glow timings, once a section's scene is in place.
  function finishSetup(sec) {
    const cfg = sec.cfg;
    const all = boundsOverall(sec, null);
    const sphere = new THREE.Sphere();
    // A shot can also pin its own center [x, y, z] and radius instead of measuring its focus.
    const build = (list) => list.map((s) => {
      const p = sec.pOf(s.at);
      let box = boundsAt(sec, s.focus, sec.timeAt(p));
      if (box.isEmpty()) box = boundsOverall(sec, s.focus);
      if (box.isEmpty()) box = all;
      box.getBoundingSphere(sphere);
      return { p, center: s.center ? new THREE.Vector3(...s.center) : sphere.center.clone(), radius: s.radius ?? sphere.radius,
        az: s.az * DEG, el: s.el * DEG, zoom: s.zoom, follow: s.follow ? s.focus : null, fov: s.fov ?? 30 };
    }).sort((a, b) => a.p - b.p);
    sec.shots = build(cfg.shots);
    // Optional phone / portrait framing (same rule as the CSS phone layout).
    if (cfg.tallShots) sec.tallShots = build(cfg.tallShots);
    sec.glow = {
      base: cfg.glow?.base ?? 0,
      boosts: (cfg.glow?.boosts || []).map((b) => ({ from: sec.pOf(b.from), to: sec.pOf(b.to), strength: b.strength })),
    };
    setTime(sec, sec.timeAt(0));
    sec.state = 'ready';
    dirty = true;
  }

  // The character sheet: avatar on a podium, animated by the clock rather than by scroll.
  async function loadAvatar(sec) {
    try {
      const av = await buildAvatar(loader, sec.cfg.avatar);
      sec.scene = makeScene();
      if (av.setupScene) av.setupScene(sec.scene);
      sec.bg = sec.scene.background;
      sec.model = av.group;
      sec.scene.add(av.group);
      prepareMaterials(sec);
      sec.mixer = new THREE.AnimationMixer(av.group); sec.actions = [];
      sec.timeAt = () => 0;
      sec.markerP = { start: 0, end: 1 };
      sec.pOf = (name) => sec.markerP[name] ?? 0;
      sec.live = av.update;
      sec.placeholder = av.placeholder;
      finishSetup(sec);
    } catch (err) {
      console.error('[avatar] failed', err);
      sec.state = 'error';
    }
  }

  async function load(sec) {
    if (sec.state) return;
    sec.state = 'loading';
    const cfg = sec.cfg;
    if (cfg.kind === 'avatar') return loadAvatar(sec);
    try {
      const [gltf, json] = await Promise.all([
        loader.loadAsync(cfg.model),
        fetch(cfg.markers).then((r) => { if (!r.ok) throw new Error(r.status + ' ' + cfg.markers); return r.json(); }),
      ]);
      sec.scene = makeScene();
      sec.model = gltf.scene;
      sec.scene.add(sec.model);
      prepareMaterials(sec);

      sec.mixer = new THREE.AnimationMixer(sec.model);
      sec.actions = gltf.animations.map((clip) => { const a = sec.mixer.clipAction(clip); a.play(); return a; });

      // Time covered by the keyframes; Blender frames map onto it from frame_start.
      let lo = Infinity, hi = 0;
      for (const c of gltf.animations) for (const tr of c.tracks) {
        lo = Math.min(lo, tr.times[0]); hi = Math.max(hi, tr.times[tr.times.length - 1]);
      }
      const fps = json.fps || 24, f0 = json.frame_start ?? 1;
      const tStart = isFinite(lo) ? lo : 0;
      const frameToTime = (f) => tStart + (f - f0) / fps;
      const tEnd = Math.max(hi, frameToTime(json.frame_end), tStart + 0.01);
      sec.timeAt = (p) => tStart + p * (tEnd - tStart);

      sec.markerP = { start: 0, end: 1 };
      for (const m of json.markers) {
        sec.markerP[m.name.replace(cfg.prefix, '')] = clamp01((frameToTime(m.frame) - tStart) / (tEnd - tStart));
      }
      sec.pOf = (name) => {
        if (name in sec.markerP) return sec.markerP[name];
        console.warn(`[${cfg.id}] unknown marker "${name}"`); return 0;
      };

      finishSetup(sec);
    } catch (err) {
      console.error(`[${cfg.id}] failed to load`, err);
      sec.state = 'error';
    }
  }

  // ---- Camera ----
  const center = new THREE.Vector3();
  const phoneMQ = matchMedia('(max-width: 760px), (orientation: portrait)');
  const parallax = { x: 0, y: 0, tx: 0, ty: 0 };
  // Distance at which a sphere of radius r fills the screen (or a boxW x boxH px part of it).
  function fitDistance(r, boxW = W, boxH = H) {
    const t = Math.tan((camera.fov / 2) * DEG);
    const v = Math.atan(t * boxH / H);
    const h = Math.atan(t * camera.aspect * boxW / W);
    return r / Math.sin(Math.min(v, h));
  }
  // The camera doesn't jump straight to where the scroll says: it glides
  // there (CAM_LAG seconds to cover most of the way), which keeps moves slow
  // and cinematic even when someone scrolls fast.
  const CAM_LAG = 0.55;
  const camPos = new THREE.Vector3(), camAt = new THREE.Vector3();
  const tgtPos = new THREE.Vector3();
  let camSec = null;
  // A shot with `follow` tracks its focus objects as they move (e.g. the laser
  // head), instead of aiming where they were at the shot's marker.
  const _fb = new THREE.Box3();
  function followCenter(sec, shot) {
    if (!shot.follow) return shot.center;
    sec.model.updateMatrixWorld(true);
    _fb.makeEmpty();
    sec.model.traverse((o) => {
      if (o.isMesh && shot.follow.test(o.name) && Math.abs(o.matrixWorld.determinant()) > 1e-15) { _tmp.setFromObject(o); _fb.union(_tmp); }
    });
    return _fb.isEmpty() ? shot.center : _fb.getCenter(shot._live || (shot._live = new THREE.Vector3()));
  }
  function placeCamera(sec, p, dt) {
    // Skill sections fill the whole screen (offset 0).
    // The hero keeps its own offsets so the avatar sits beside the stat sheet.
    const off = sec.cfg.offset || {};
    // A section with `safe` gives a screen box (px) the model must fit inside, e.g. the
    // empty slot beside the hero's stat sheet; the camera centers on it and backs off
    // until the whole model fits, so no screen shape can crop it.
    const R = sec.cfg.safe && sec.cfg.safe(W, H);
    if (R) camera.setViewOffset(W, H, W / 2 - (R.left + R.right) / 2, H / 2 - (R.top + R.bottom) / 2, W, H);
    else if (layout === 'wide') camera.setViewOffset(W, H, -(off.wide ?? 0) * W, 0, W, H);
    else camera.setViewOffset(W, H, 0, (off.tall ?? 0) * H, W, H);
    const s = sec.tallShots && phoneMQ.matches ? sec.tallShots : sec.shots;
    let i = 0;
    while (i < s.length - 2 && p >= s[i + 1].p) i++;
    const a = s[i], b = s[i + 1] || a;
    const k = b.p > a.p ? smooth(clamp01((p - a.p) / (b.p - a.p))) : 0;
    center.lerpVectors(followCenter(sec, a), followCenter(sec, b), k);
    const az = lerp(a.az, b.az, k) + parallax.x * 4 * DEG;
    const el = lerp(a.el, b.el, k) + parallax.y * 2.5 * DEG;
    // Lens: a narrow one from far away looks flat (almost no perspective),
    // a normal one up close looks 3D. Distance is refit to the lens below.
    camera.fov = lerp(a.fov, b.fov, k);
    const close = sec.cfg.closeup ?? 1;
    const dist = (R ? fitDistance(lerp(a.radius, b.radius, k), R.right - R.left, R.bottom - R.top)
      : fitDistance(lerp(a.radius, b.radius, k)) * (layout === 'tall' ? (off.tallZoom ?? 1) : 1)) * lerp(a.zoom, b.zoom, k) * close;
    tgtPos.set(
      center.x + Math.sin(az) * Math.cos(el) * dist,
      center.y + Math.sin(el) * dist,
      center.z + Math.cos(az) * Math.cos(el) * dist,
    );
    if (camSec !== sec || !dt) { camPos.copy(tgtPos); camAt.copy(center); camSec = sec; }
    else {
      const f = 1 - Math.exp(-dt / (CAM_LAG / 3));
      camPos.lerp(tgtPos, f); camAt.lerp(center, f);
    }
    camera.position.copy(camPos);
    const d = camPos.distanceTo(camAt);
    camera.near = d / 60; camera.far = d * 60;
    camera.updateProjectionMatrix();
    camera.lookAt(camAt);
    // Still gliding? Then keep rendering even if the scroll has stopped.
    return camPos.distanceTo(tgtPos) + camAt.distanceTo(center) > d * 1e-4;
  }

  function glowAt(sec, p) {
    let boost = 0; const w = 0.025;
    for (const b of sec.glow.boosts) {
      const v = smooth(clamp01((p - b.from + w) / w)) * smooth(clamp01((b.to + w - p) / w));
      boost = Math.max(boost, b.strength * v);
    }
    return sec.glow.base + boost;
  }

  // ---- Render ----
  let dirty = true, lastSec = null, lastP = -1, gliding = false;
  const clock = new THREE.Clock();
  function frame(sec) {
    const dt = Math.min(clock.getDelta(), 0.1);
    parallax.x += (parallax.tx - parallax.x) * 0.08;
    parallax.y += (parallax.ty - parallax.y) * 0.08;
    const moving = Math.abs(parallax.tx - parallax.x) + Math.abs(parallax.ty - parallax.y) > 1e-3;

    // Switching to another section's scene: freeze the old one into the fade
    // layer first, so it dissolves into the new one instead of cutting.
    const ready = sec && sec.state === 'ready';
    if ((ready ? sec : 'blank') !== lastSec && lastSec && lastSec !== 'blank' && lastSec.state === 'ready') crossfadeFrom(lastSec);

    if (!ready) {
      if (lastSec !== 'blank') { renderer.setRenderTarget(null); renderer.clear(); lastSec = 'blank'; }
      return;
    }
    if (!sec.live && !dirty && !moving && !gliding && sec === lastSec && Math.abs(sec.p - lastP) < 1e-5) return;   // nothing changed
    dirty = false; lastSec = sec; lastP = sec.p;
    if (sec.live) sec.live(clock.elapsedTime, dt, parallax);
    gliding = draw(sec, dt);
  }

  // ---- Crossfade between scenes ----
  // A 2D canvas laid over the 3D one. On a switch it gets a copy of the old
  // scene's last frame and fades out over FADE seconds.
  const FADE = 0.9;
  const fadeCanvas = document.createElement('canvas');
  fadeCanvas.className = 'stage-fade';
  fadeCanvas.setAttribute('aria-hidden', 'true');
  canvas.after(fadeCanvas);
  const fadeCtx = fadeCanvas.getContext('2d');
  function crossfadeFrom(old) {
    draw(old, 0);                                    // re-render it, then copy while the pixels are still there
    if (fadeCanvas.width !== canvas.width || fadeCanvas.height !== canvas.height) {
      fadeCanvas.width = canvas.width; fadeCanvas.height = canvas.height;
    }
    fadeCtx.drawImage(canvas, 0, 0);
    fadeCanvas.style.transition = 'none';
    fadeCanvas.style.opacity = '1';
    void fadeCanvas.offsetWidth;                     // apply opacity 1 before starting the fade
    fadeCanvas.style.transition = `opacity ${FADE}s ease-in-out`;
    fadeCanvas.style.opacity = '0';
    dirty = true;
  }

  // Pose, camera and render for one section. Returns true while the camera is still gliding.
  function draw(sec, dt) {
    setTime(sec, sec.timeAt(sec.p));
    const still = placeCamera(sec, sec.p, dt);
    // A section can ask to be brighter on phones, where its frame is small (see phoneExposure).
    renderer.toneMappingExposure = sec.cfg.phoneExposure && phoneMQ.matches ? sec.cfg.phoneExposure : 1;

    const strength = lite ? 0 : glowAt(sec, sec.p);
    if (strength > 0.01 && sec.glowMeshes.length) {
      bloomPass.strength = strength;
      // Pass 1: glowing parts only.
      sec.scene.background = null;
      for (const o of sec.plainMeshes) {
        const transparent = Array.isArray(o.material) ? o.material.some((m) => m.transparent) : o.material.transparent;
        if (transparent) { o.userData.wasVisible = o.visible; o.visible = false; }
        else { o.userData.realMat = o.material; o.material = blackMat; }
      }
      bloomRender.scene = sec.scene;
      bloomComposer.render();
      for (const o of sec.plainMeshes) {
        if (o.userData.realMat) { o.material = o.userData.realMat; o.userData.realMat = null; }
        else if ('wasVisible' in o.userData) { o.visible = o.userData.wasVisible; delete o.userData.wasVisible; }
      }
      sec.scene.background = sec.bg || PAPER;
      // Pass 2: everything, plus the glow.
      finalRender.scene = sec.scene;
      finalComposer.render();
    } else {
      renderer.setRenderTarget(null);
      renderer.render(sec.scene, camera);
    }
    return still;
  }

  addEventListener('resize', resize);
  resize();

  return {
    load,
    frame,
    setParallax(x, y) { parallax.tx = x; parallax.ty = y; },
    setLite(v) { lite = v; resize(); },
    get lite() { return lite; },
    debug: { THREE, renderer, camera },
  };
}

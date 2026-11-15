/* addmagic · the 3D rabbit on the home stage.
   Source for rabbit3d.min.js. Rebuild after editing:
     npx esbuild src/rabbit3d.js --bundle --minify --format=esm --alias:three=./lab/vendor/three.module.js --outfile=rabbit3d.min.js
   The model (assets/models/rabbit.glb) has two parts, "Rabbit" and "Ring", so the ring can turn on its own. */
import {
  WebGLRenderer, Scene, PerspectiveCamera, Group, Box3, Vector3, Quaternion, HemisphereLight, DirectionalLight,
  MeshPhysicalMaterial, Color, NeutralToneMapping, Sprite, SpriteMaterial, CanvasTexture, AdditiveBlending, NormalBlending,
  BufferGeometry, Float32BufferAttribute, LineLoop, LineBasicMaterial, MathUtils,
} from 'three';
import { GLTFLoader } from '../lab/vendor/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from '../lab/vendor/jsm/libs/meshopt_decoder.module.js';

const story = document.getElementById('story');
const FX = window.AMFX || { reduce: false, fine: true, lite: false, onReady: f => f() };
if (story && !story.classList.contains('flat')) start();

function start() {
  const stage = story.querySelector('.story-stage'), canvas = document.getElementById('rabbitGL');
  const beats = [...story.querySelectorAll('.beat')], dots = [...story.querySelectorAll('.story-dots li')], labels = [...story.querySelectorAll('.story-nodes li')];
  const flat = () => { story.classList.add('flat'); stage.classList.remove('gl-on', 'dark'); beats.forEach(b => b.classList.add('on')); FX.sync && FX.sync(); };
  let renderer;
  try { renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' }); } catch (e) { flat(); return; }
  const DPR = Math.min(window.devicePixelRatio || 1, FX.lite ? 1.25 : 2);
  renderer.setPixelRatio(DPR);
  renderer.toneMapping = NeutralToneMapping;
  renderer.setClearColor(0x000000, 0);

  const FOV = 26, DIST = 6, VIEW_H = 2 * DIST * Math.tan(MathUtils.degToRad(FOV / 2));
  const scene = new Scene(), camera = new PerspectiveCamera(FOV, 1, .1, 40);
  camera.position.set(0, 0, DIST);
  const hemi = new HemisphereLight(0xffffff, 0x7f86c8, 1);
  const key = new DirectionalLight(0xffffff, 2); key.position.set(-2.5, 3.5, 4);
  const rimA = new DirectionalLight(0x32B7FF, 2.6); rimA.position.set(-4, 1.2, -3);
  const rimB = new DirectionalLight(0xEC4CFF, 2.6); rimB.position.set(4, .8, -3);
  scene.add(hemi, key, rimA, rimB);

  const rig = new Group(), tilt = new Group(), turn = new Group();   // screen placement > pointer tilt > yaw
  scene.add(rig); rig.add(tilt); tilt.add(turn);

  // soft halo behind the model: neon bloom on the dark stage, a lavender wash on the light one
  const halo = (() => {
    const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d');
    const gr = g.createRadialGradient(128, 128, 0, 128, 128, 128);
    gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(.35, 'rgba(255,255,255,.42)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
    const tex = new CanvasTexture(c);
    const mk = (color, x, y, s) => { const sp = new Sprite(new SpriteMaterial({ map: tex, color, transparent: true, depthWrite: false, depthTest: false })); sp.position.set(x, y, -.6); sp.scale.setScalar(s); sp.renderOrder = -1; rig.add(sp); return sp; };
    return [mk(0x32B7FF, -.22, -.12, 1.5), mk(0x8A4DFF, .02, .08, 1.7), mk(0xEC4CFF, .26, -.2, 1.45)];
  })();

  // two orbit lines in the ring's plane, with a light that travels along each
  const orbits = [];
  const RING_N = new Vector3(.2543, .9393, -.2303).normalize();   // from tools/split_rabbit.py, converted to glTF axes
  const ringQ = new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), RING_N);
  [[.66, 0x32B7FF, .19], [.84, 0xC24DFF, -.13]].forEach(([r, color, speed]) => {
    const pts = []; for (let i = 0; i < 128; i++) { const a = i / 128 * Math.PI * 2; pts.push(Math.cos(a) * r, 0, Math.sin(a) * r * .82); }
    const geo = new BufferGeometry(); geo.setAttribute('position', new Float32BufferAttribute(pts, 3));
    const line = new LineLoop(geo, new LineBasicMaterial({ color, transparent: true, opacity: .5, depthWrite: false }));
    const g = new Group(); g.quaternion.copy(ringQ); g.position.y = -.2; g.add(line);
    const dot = new Sprite(new SpriteMaterial({ map: halo[0].material.map, color, transparent: true, depthWrite: false, blending: AdditiveBlending })); dot.scale.setScalar(.09); g.add(dot);
    turn.add(g); orbits.push({ g, line, dot, r, speed });
  });

  // network overlay (lines and dots in SVG, labels already in the page)
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('class', 'story-net'); svg.setAttribute('aria-hidden', 'true');
  const PAL = ['#32B7FF', '#307BFF', '#934BFF', '#C24DFF', '#EC4CFF'];
  svg.innerHTML = PAL.map(c => `<line stroke="${c}"/><circle r="5" fill="${c}"/><circle r="11" fill="${c}" opacity=".22"/>`).join('');
  stage.insertBefore(svg, stage.querySelector('.story-nodes'));
  const netLines = [...svg.querySelectorAll('line')], netDots = [...svg.querySelectorAll('circle')];

  let ring = null, mats = [], loaded = false, introStart = 0;
  const loader = new GLTFLoader(); loader.setMeshoptDecoder(MeshoptDecoder);
  loader.load('assets/models/rabbit.glb', g => {
    if (story.classList.contains('flat')) return; // the page already fell back to the picture
    const o = g.scene, box = new Box3().setFromObject(o), size = box.getSize(new Vector3()), c = box.getCenter(new Vector3());
    const s = 1 / size.y; o.scale.setScalar(s); o.position.copy(c).multiplyScalar(-s);
    o.traverse(m => {
      if (!m.isMesh) return;
      const src = m.material;
      m.material = new MeshPhysicalMaterial({ map: src.map, normalMap: src.normalMap, roughness: .3, metalness: 0, clearcoat: .55, clearcoatRoughness: .3,
        emissive: new Color(0xffffff), emissiveMap: src.map, emissiveIntensity: .3 });
      // the generated texture is duller than the logo: lift saturation in the shader
      m.material.onBeforeCompile = sh => { sh.fragmentShader = sh.fragmentShader.replace('#include <map_fragment>', `#include <map_fragment>
        { float l = dot(diffuseColor.rgb, vec3(.2126,.7152,.0722)); diffuseColor.rgb = clamp(mix(vec3(l), diffuseColor.rgb, 1.45) * 1.18, 0., 1.); }`); };
      mats.push(m.material);
    });
    ring = o.getObjectByName('Ring');
    turn.add(o);
    loaded = true; stage.classList.add('gl-on');
    FX.onReady(() => { introStart = performance.now(); });
    kick();
  }, undefined, () => flat());

  // [progress, centre x, centre y (from top), height (× viewport), network, yaw]
  const KEYS = {
    wide: [[0, .74, .54, .66, 0, .5], [.3, .7, .56, 1.2, 0, -.35], [.56, .28, .46, 1.15, 0, 2.6], [.82, .5, .4, .36, 1, -.25], [1, .5, .4, .36, 1, .25]],
    tall: [[0, .5, .27, .34, 0, .5], [.3, .55, .34, .62, 0, -.35], [.56, .4, .3, .6, 0, 2.6], [.82, .5, .34, .2, 1, -.25], [1, .5, .34, .2, 1, .25]],
  };
  const cam = { x: .74, y: .54, s: .66, n: 0, d: 0, yaw: .5 }, mouse = { x: 0, y: 0, tx: 0, ty: 0 };
  let W = 0, H = 0, progress = 0, running = false, visible = false, beat = -1, started = false;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), ease = t => t * t * (3 - 2 * t);
  const resize = () => { W = stage.clientWidth; H = stage.clientHeight; renderer.setSize(W, H, false); camera.aspect = W / H; camera.updateProjectionMatrix(); svg.setAttribute('viewBox', `0 0 ${W} ${H}`); };
  const target = p => {
    const k = W / H < .85 ? KEYS.tall : KEYS.wide;
    let i = 0; while (i < k.length - 2 && p > k[i + 1][0]) i++;
    const a = k[i], b = k[i + 1], t = ease(clamp((p - a[0]) / (b[0] - a[0]))), L = j => a[j] + (b[j] - a[j]) * t;
    const fit = W / H >= .85 ? Math.min(1, (W * .42) / (a[3] * H * .97)) : 1;   // keep the opening frame inside narrow windows
    return { x: L(1), y: L(2), s: L(3) * (i === 0 ? fit + (1 - fit) * t : 1), n: L(4), yaw: L(5) };
  };
  const onScroll = () => {
    const r = story.getBoundingClientRect();
    progress = clamp(-r.top / (r.height - innerHeight));
    story.classList.toggle('moved', progress > .02);
    const b = progress < .21 ? 0 : progress < .45 ? 1 : progress < .7 ? 2 : 3;
    if (b !== beat) { beat = b; beats.forEach((el, i) => el.classList.toggle('on', i === b)); dots.forEach((el, i) => el.classList.toggle('on', i === b)); }
    kick();
  };
  const spin = new Quaternion();
  const frame = now => {
    if (!visible || story.classList.contains('flat')) { running = false; return; }
    requestAnimationFrame(frame);
    if (!loaded) return;
    const t = target(progress);
    if (!started) { started = true; Object.assign(cam, t); }
    const dk = ease(clamp((progress - .15) / .12)); cam.d += (dk - cam.d) * .12;
    if (stage.classList.contains('dark') !== cam.d > .5) { stage.classList.toggle('dark', cam.d > .5); FX.sync && FX.sync(); }
    for (const k of ['x', 'y', 's', 'n', 'yaw']) cam[k] += (t[k] - cam[k]) * .08;
    mouse.x += (mouse.tx - mouse.x) * .06; mouse.y += (mouse.ty - mouse.y) * .06;
    const time = now / 1000, intro = introStart ? clamp((now - introStart) / 1900) : 0, ie = 1 - Math.pow(1 - intro, 3);

    const aspect = W / H;
    rig.position.set((cam.x - .5) * VIEW_H * aspect, (.5 - cam.y) * VIEW_H + Math.sin(time * .9) * .025 * cam.s, 0);
    rig.scale.setScalar(cam.s * VIEW_H * (.82 + .18 * ie));
    tilt.rotation.set(-mouse.y * .16, mouse.x * .3, 0);
    turn.rotation.y = cam.yaw + Math.sin(time * .35) * .12 - (1 - ie) * 1.5;
    if (ring) { spin.setFromAxisAngle(RING_N, .006); ring.quaternion.premultiply(spin); }

    const dark = cam.d, quiet = 1 - cam.n * .85;
    mats.forEach(m => { m.emissiveIntensity = (.26 + .5 * dark) * (1 + .05 * Math.sin(time * 1.3)); });
    hemi.intensity = 1.25 - .75 * dark; key.intensity = 2.1 - .9 * dark;
    key.position.set(-2.5 + mouse.x * 2, 3.5 + mouse.y * 1.5, 4);
    rimA.intensity = rimB.intensity = 1.6 + 2.2 * dark;
    halo.forEach((h, i) => { h.material.blending = dark > .5 ? AdditiveBlending : NormalBlending; h.material.opacity = (dark > .5 ? .34 : .2) * ie * (.9 + .1 * Math.sin(time * .8 + i * 2)); });
    orbits.forEach(o => {
      o.line.material.opacity = (.34 + .22 * dark) * ie * quiet;
      const a = time * o.speed * 2 + o.r * 4; o.dot.position.set(Math.cos(a) * o.r, 0, Math.sin(a) * o.r * .82);
      o.dot.material.opacity = ie * quiet; o.dot.material.blending = dark > .5 ? AdditiveBlending : NormalBlending;
    });

    // the five service nodes around the rabbit
    const cx = cam.x * W, cy = cam.y * H, rx = Math.min(W * .4, H * .62) * (.55 + .45 * cam.n), ry = rx * (aspect < .85 ? .9 : .46);
    svg.style.opacity = clamp(cam.n * 1.4 - .2);
    for (let i = 0; i < 5; i++) {
      const a = -Math.PI / 2 + i * (Math.PI * 2 / 5) + .32, nx = cx + Math.cos(a) * rx, ny = cy + Math.sin(a) * ry + Math.cos(a) * rx * .1;
      const sx = cx + (nx - cx) * .24, sy = cy + (ny - cy) * .24, l = netLines[i];
      l.setAttribute('x1', sx); l.setAttribute('y1', sy); l.setAttribute('x2', nx); l.setAttribute('y2', ny);
      netDots[i * 2].setAttribute('cx', nx); netDots[i * 2].setAttribute('cy', ny); netDots[i * 2 + 1].setAttribute('cx', nx); netDots[i * 2 + 1].setAttribute('cy', ny);
      const lab = labels[i]; if (lab) { lab.style.transform = `translate(${nx.toFixed(1)}px,${ny.toFixed(1)}px)`; lab.style.opacity = clamp(cam.n * 1.6 - .5 - i * .05).toFixed(2); }
    }
    renderer.render(scene, camera);
  };
  const kick = () => { if (visible && !running) { running = true; requestAnimationFrame(frame); } };
  new IntersectionObserver(es => { visible = es[0].isIntersecting; kick(); }).observe(story);
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', () => { resize(); onScroll(); });
  if (FX.fine) addEventListener('pointermove', e => { mouse.tx = (e.clientX / innerWidth) * 2 - 1; mouse.ty = -((e.clientY / innerHeight) * 2 - 1); }, { passive: true });
  canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); visible = false; flat(); });
  resize(); onScroll();
}

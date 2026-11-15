/* addmagic · the magic hat on the home stage: a 3D magician's hat, and the official
   rabbit logo rising out of it as light.
   Source for rabbit3d.min.js. Rebuild after editing:
     npx esbuild src/rabbit3d.js --bundle --minify --format=esm --alias:three=./lab/vendor/three.module.js --outfile=rabbit3d.min.js
   The hat is built here from a profile curve. The rabbit is assets/rabbit.png, unchanged. */
import {
  WebGLRenderer, Scene, PerspectiveCamera, Group, Vector2, HemisphereLight, DirectionalLight, MeshPhysicalMaterial, MeshBasicMaterial,
  NeutralToneMapping, Sprite, SpriteMaterial, CanvasTexture, TextureLoader, SRGBColorSpace, AdditiveBlending, NormalBlending,
  BufferGeometry, Float32BufferAttribute, LineLoop, LineBasicMaterial, MathUtils, LatheGeometry, CylinderGeometry, CircleGeometry, PlaneGeometry, Mesh, DoubleSide,
} from 'three';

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

  // ---- shared soft dot texture
  const dotTex = (() => {
    const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d');
    const gr = g.createRadialGradient(128, 128, 0, 128, 128, 128);
    gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(.35, 'rgba(255,255,255,.42)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gr; g.fillRect(0, 0, 256, 256); return new CanvasTexture(c);
  })();
  const sprite = (color, scale, parent) => { const sp = new Sprite(new SpriteMaterial({ map: dotTex, color, transparent: true, depthWrite: false })); sp.scale.setScalar(scale); parent.add(sp); return sp; };

  // Layout, in units of the composition's height: hat from y = -.56 to RIM, the rabbit above it.
  const RIM = -.18, R_TOP = .24, R_BASE = .19, BRIM = .35;

  // soft light behind the rabbit: neon bloom on the dark stage, a lavender wash on the light one
  const halo = [[0x32B7FF, -.2, .16, 1.35], [0x8A4DFF, .02, .26, 1.5], [0xEC4CFF, .22, .1, 1.3]].map(([c, x, y, sc]) => { const h = sprite(c, sc, rig); h.position.set(x, y, -.7); h.renderOrder = -1; return h; });

  // ---- the hat: a magician's top hat, opening upward
  const hat = new Group(); turn.add(hat);
  const profile = [[0, -.56], [R_BASE - .02, -.56], [R_BASE, -.545], [R_TOP - .012, RIM - .03], [R_TOP, RIM - .012], [BRIM - .02, RIM - .006], [BRIM, RIM + .004], [BRIM - .006, RIM + .016], [R_TOP, RIM + .012],
    [R_TOP - .022, RIM - .004], [R_BASE - .022, -.52], [0, -.52]].map(([x, y]) => new Vector2(x, y));
  const hatMat = new MeshPhysicalMaterial({ color: 0x14152c, roughness: .34, metalness: 0, clearcoat: .7, clearcoatRoughness: .28, side: DoubleSide });
  hat.add(new Mesh(new LatheGeometry(profile, 96), hatMat));
  // band in the brand gradient, just under the brim
  const bandTex = (() => {
    const c = document.createElement('canvas'); c.width = 512; c.height = 8; const g = c.getContext('2d');
    const gr = g.createLinearGradient(0, 0, 512, 0);
    [[0, '#32B7FF'], [.25, '#575CFF'], [.5, '#E84DFF'], [.75, '#575CFF'], [1, '#32B7FF']].forEach(([t, col]) => gr.addColorStop(t, col));
    g.fillStyle = gr; g.fillRect(0, 0, 512, 8); const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; return t;
  })();
  const bandMat = new MeshBasicMaterial({ map: bandTex, toneMapped: false });
  const band = new Mesh(new CylinderGeometry(R_TOP - .008, R_TOP - .019, .06, 96, 1, true), bandMat); band.position.y = RIM - .075; hat.add(band);
  // light inside the hat
  const glow = new Mesh(new CircleGeometry(R_TOP - .03, 48), new MeshBasicMaterial({ map: dotTex, color: 0xb9a4ff, transparent: true, depthWrite: false, toneMapped: false, blending: AdditiveBlending }));
  glow.rotation.x = -Math.PI / 2; glow.position.y = RIM - .03; glow.renderOrder = 1; hat.add(glow);

  // ---- the rabbit: the official logo picture, rising out of the hat
  const RAB_H = .86, RAB_Y = RIM + .385;   // final height and centre of the picture
  const rabbitMat = new MeshBasicMaterial({ transparent: true, depthWrite: false, toneMapped: false, premultipliedAlpha: true, opacity: 0 });
  const rabbit = new Mesh(new PlaneGeometry(RAB_H * 895 / 967, RAB_H), rabbitMat); rabbit.renderOrder = 2; turn.add(rabbit);

  // ---- orbit lines around the brim, each with a travelling light
  const orbits = [[.52, 0x32B7FF, .19], [.68, 0xC24DFF, -.13]].map(([r, color, speed]) => {
    const pts = []; for (let i = 0; i < 128; i++) { const a = i / 128 * Math.PI * 2; pts.push(Math.cos(a) * r, 0, Math.sin(a) * r); }
    const geo = new BufferGeometry(); geo.setAttribute('position', new Float32BufferAttribute(pts, 3));
    const line = new LineLoop(geo, new LineBasicMaterial({ color, transparent: true, opacity: .5, depthWrite: false }));
    const g = new Group(); g.rotation.z = -.14; g.position.y = RIM + .02; g.add(line);
    const dot = sprite(color, .08, g);
    turn.add(g); return { line, dot, r, speed };
  });

  // ---- sparks drifting up out of the hat
  const SPARK_COL = [0x32B7FF, 0x934BFF, 0xEC4CFF, 0xffffff];
  const sparks = Array.from({ length: 16 }, (_, i) => { const sp = sprite(SPARK_COL[i % 4], .03, turn); sp.renderOrder = 3; return { sp, seed: i * 12.9898, speed: .1 + (i % 5) * .025, size: .018 + (i % 3) * .012 }; });

  // network overlay (lines and dots in SVG, labels already in the page)
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('class', 'story-net'); svg.setAttribute('aria-hidden', 'true');
  const PAL = ['#32B7FF', '#307BFF', '#934BFF', '#C24DFF', '#EC4CFF'];
  svg.innerHTML = PAL.map(c => `<line stroke="${c}"/><circle r="5" fill="${c}"/><circle r="11" fill="${c}" opacity=".22"/>`).join('');
  stage.insertBefore(svg, stage.querySelector('.story-nodes'));
  const netLines = [...svg.querySelectorAll('line')], netDots = [...svg.querySelectorAll('circle')];

  let loaded = false, introStart = 0;
  new TextureLoader().load('assets/rabbit.png', tex => {
    if (story.classList.contains('flat')) return; // the page already fell back to the picture
    tex.colorSpace = SRGBColorSpace; tex.premultiplyAlpha = true; tex.anisotropy = 4;
    rabbitMat.map = tex; rabbitMat.needsUpdate = true;
    loaded = true; stage.classList.add('gl-on');
    FX.onReady(() => { introStart = performance.now() + 250; });
    kick();
  }, undefined, () => flat());

  // [progress, centre x, centre y (from top), height (× viewport), network, yaw]
  const KEYS = {
    wide: [[0, .74, .53, .7, 0, .16], [.3, .7, .7, 1.25, 0, -.14], [.56, .28, .66, 1.1, 0, .16], [.82, .5, .4, .38, 1, 0], [1, .5, .4, .38, 1, 0]],
    tall: [[0, .5, .27, .36, 0, .12], [.3, .54, .38, .6, 0, -.1], [.56, .46, .38, .58, 0, .12], [.82, .5, .34, .22, 1, 0], [1, .5, .34, .22, 1, 0]],
  };
  const cam = { x: .74, y: .53, s: .7, n: 0, d: 0, yaw: .16 }, mouse = { x: 0, y: 0, tx: 0, ty: 0 };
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
    const time = now / 1000, intro = introStart ? clamp((now - introStart) / 2600) : 0;

    const aspect = W / H, dark = cam.d, quiet = 1 - cam.n * .85, add = dark > .5 ? AdditiveBlending : NormalBlending;
    rig.position.set((cam.x - .5) * VIEW_H * aspect, (.5 - cam.y) * VIEW_H, 0);
    rig.scale.setScalar(cam.s * VIEW_H);
    tilt.rotation.set(.2 - mouse.y * .1, mouse.x * .16, 0);   // tipped a little toward the viewer, so the opening shows
    turn.rotation.y = cam.yaw + Math.sin(time * .35) * .05;

    // the trick: the hat settles, light builds inside it, the rabbit rises out
    const drop = 1 - Math.pow(1 - clamp(intro * 2.4), 3);                      // hat arrives
    const rise = ease(clamp((intro - .28) / .72)), re = 1 - Math.pow(1 - rise, 3);   // rabbit comes out
    hat.position.y = (1 - drop) * -.12; hat.rotation.z = (1 - drop) * -.18;
    const bob = Math.sin(time * .9) * .012 * re;
    rabbit.scale.setScalar(.36 + .64 * re);
    rabbit.position.set(0, RIM - .2 + (RAB_Y - RIM + .2) * re + bob, 0);
    rabbitMat.opacity = clamp(rise * 2.2) * (1 + .04 * Math.sin(time * 1.3));
    glow.material.opacity = (.35 + .65 * Math.sin(clamp(intro * 1.6) * Math.PI) + .25 * re) * (.85 + .15 * Math.sin(time * 1.7));

    hemi.intensity = 1.5 - .95 * dark; key.intensity = 2.2 - .9 * dark;
    key.position.set(-2.5 + mouse.x * 2, 3.5 + mouse.y * 1.5, 4);
    rimA.intensity = rimB.intensity = 1.8 + 2.6 * dark;
    halo.forEach((h, i) => { h.material.blending = add; h.material.opacity = (dark > .5 ? .3 : .17) * re * (.9 + .1 * Math.sin(time * .8 + i * 2)); });
    orbits.forEach(o => {
      o.line.material.opacity = (.34 + .22 * dark) * re * quiet;
      const a = time * o.speed * 2 + o.r * 4; o.dot.position.set(Math.cos(a) * o.r, 0, Math.sin(a) * o.r);
      o.dot.material.opacity = re * quiet; o.dot.material.blending = add;
    });
    sparks.forEach(k => {
      const ph = (time * k.speed + k.seed) % 1, a = k.seed * 7.3;
      k.sp.position.set(Math.cos(a) * (.05 + ph * .2), RIM + ph * .78, Math.sin(a) * (.05 + ph * .2) * .6 + .02);
      k.sp.scale.setScalar(k.size * (1 + .5 * Math.sin(time * 3 + k.seed)));
      k.sp.material.opacity = Math.sin(ph * Math.PI) * .9 * clamp(intro * 2 - .5) * quiet; k.sp.material.blending = add;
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

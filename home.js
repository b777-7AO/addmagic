/* addmagic · home: living rabbit + spatial story (WebGL), liquid service
   constellation (WebGL), four-systems demo (DOM/SVG), work rail.
   Only one WebGL scene renders at a time: each loop stops when its section is off screen. */
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const FX = window.AMFX || { reduce: false, fine: true, lite: false, onReady: f => f() };
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const ease = t => t * t * (3 - 2 * t);
  const DPR = Math.min(window.devicePixelRatio || 1, FX.lite ? 1.25 : 1.75);

  function program(gl, vs, fs) {
    const mk = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); return s; };
    const p = gl.createProgram(); gl.attachShader(p, mk(gl.VERTEX_SHADER, vs)); gl.attachShader(p, mk(gl.FRAGMENT_SHADER, fs)); gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
    gl.useProgram(p);
    const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const a = gl.getAttribLocation(p, 'a'); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
    const u = {}; const n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS);
    for (let i = 0; i < n; i++) { const info = gl.getActiveUniform(p, i); const name = info.name.replace('[0]', ''); u[name] = gl.getUniformLocation(p, info.name); }
    return u;
  }
  const VS = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
  const PAL = `vec3 pal(float t){vec3 a=vec3(.196,.718,1.),b=vec3(.341,.361,1.),c=vec3(.91,.30,1.);t=clamp(t,0.,1.);return t<.5?mix(a,b,t*2.):mix(b,c,(t-.5)*2.);}`;

  /* ================= 1. Living rabbit + spatial story =================
     The 3D scene lives in rabbit3d.min.js (source: src/rabbit3d.js). Here: only the fallbacks. */
  (function () {
    const story = $('#story'); if (!story) return;
    const stage = $('.story-stage', story);
    const flat = () => { if (stage.classList.contains('gl-on')) return; story.classList.add('flat'); stage.classList.remove('dark'); $$('.beat', story).forEach(b => b.classList.add('on')); FX.sync && FX.sync(); };
    let ok = !FX.reduce && !/[?&]flat\b/.test(location.search); // ?flat forces the fallback for testing
    if (ok) { try { ok = !!document.createElement('canvas').getContext('webgl2') || !!document.createElement('canvas').getContext('webgl'); } catch (e) { ok = false; } }
    if (!ok) flat(); else setTimeout(flat, 12000); // model or script never arrived: show the page as a normal one
  })();

  /* ================= 2. Service constellation with a liquid core ================= */
  (function () {
    const stage = $('.co-stage'); if (!stage) return;
    const nodes = $$('.co-node', stage), details = $$('.co-detail'), svg = $('.co-lines', stage), canvas = $('#liquidGL');
    const N = nodes.length;
    let cur = 0, touched = false;
    // lay the five nodes out on a ring and draw the spokes
    let lines = '<defs><linearGradient id="coGrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#32B7FF"/><stop offset="1" stop-color="#E84DFF"/></linearGradient></defs><ellipse cx="50" cy="50" rx="41" ry="41"/><ellipse cx="50" cy="50" rx="27" ry="27" stroke-dasharray="1 2.5"/>';
    const ring = () => { // pull the labels inward on narrow screens so none is cut off
      const rx = stage.clientWidth < 560 ? 31 : 41;
      nodes.forEach((n, i) => { const a = -Math.PI / 2 + i * (Math.PI * 2 / N); n.style.setProperty('--x', 50 + Math.cos(a) * rx + '%'); n.style.setProperty('--y', 50 + Math.sin(a) * 41 + '%'); });
    };
    ring(); addEventListener('resize', ring);
    nodes.forEach((n, i) => {
      const a = -Math.PI / 2 + i * (Math.PI * 2 / N);
      lines += `<line x1="${50 + Math.cos(a) * 20}" y1="${50 + Math.sin(a) * 20}" x2="${50 + Math.cos(a) * 37}" y2="${50 + Math.sin(a) * 37}" data-i="${i}"/>`;
    });
    svg.innerHTML = lines;
    const spokes = $$('line', svg);

    let mixFrom = 0, mixTo = 0, mixT = 1, mixStart = 0;
    const select = (i, user) => {
      if (user) touched = true;
      if (i === cur && mixT >= 1) return;
      mixFrom = cur; mixTo = i; mixT = 0; mixStart = performance.now(); cur = i;
      nodes.forEach((n, j) => { n.setAttribute('aria-selected', String(j === i)); n.tabIndex = j === i ? 0 : -1; });
      details.forEach((d, j) => { d.hidden = j !== i; });
      spokes.forEach((l, j) => l.classList.toggle('on', j === i));
      kick();
    };
    nodes.forEach((n, i) => {
      n.addEventListener('click', () => select(i, true));
      n.addEventListener('pointerenter', () => { if (FX.fine) select(i, true); });
      n.addEventListener('keydown', e => {
        const d = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0;
        if (!d) return; e.preventDefault(); const j = (cur + d + N) % N; select(j, true); nodes[j].focus();
      });
    });
    spokes[0].classList.add('on'); nodes.forEach((n, j) => { n.tabIndex = j === 0 ? 0 : -1; });

    let gl = null, U = null, running = false, visible = false, kick = () => {};
    if (!FX.reduce) { try { gl = canvas.getContext('webgl', { antialias: false, alpha: true, premultipliedAlpha: true }); } catch (e) {} }
    if (gl) {
      const FS = `precision highp float;
uniform vec2 uRes,uMouse;uniform float uTime,uWob;uniform float uW[5];
${PAL}
float smin(float a,float b,float k){float h=clamp(.5+.5*(b-a)/k,0.,1.);return mix(b,a,h)-k*h*(1.-h);}
float box(vec2 p,vec2 b,float r){vec2 d=abs(p)-b+r;return length(max(d,0.))+min(max(d.x,d.y),0.)-r;}
float seg(vec2 p,vec2 a,vec2 b,float r){vec2 pa=p-a,ba=b-a;return length(pa-ba*clamp(dot(pa,ba)/dot(ba,ba),0.,1.))-r;}
float shape(vec2 p){
  // 0 network (AI), 1 window (web), 2 lens (SEO), 3 rising bars (marketing), 4 spark (brand)
  float a=length(p-vec2(0.,-.04))-.15;
  a=smin(a,length(p-vec2(0.,.46))-.13,.07);a=smin(a,length(p-vec2(-.43,-.33))-.13,.07);a=smin(a,length(p-vec2(.43,-.33))-.13,.07);
  a=smin(a,seg(p,vec2(0.,-.04),vec2(0.,.46),.035),.06);a=smin(a,seg(p,vec2(0.,-.04),vec2(-.43,-.33),.035),.06);a=smin(a,seg(p,vec2(0.,-.04),vec2(.43,-.33),.035),.06);
  float b=max(box(p,vec2(.56,.41),.09),-box(p-vec2(0.,.2),vec2(.7,.016),0.));
  b=max(b,-(length(p-vec2(-.42,.31))-.03));
  float c=min(abs(length(p-vec2(-.1,.1))-.33)-.075,seg(p,vec2(.17,-.17),vec2(.47,-.47),.085));
  float d=min(min(box(p-vec2(-.38,-.3),vec2(.13,.2),.06),box(p-vec2(0.,-.14),vec2(.13,.36),.06)),box(p-vec2(.38,.03),vec2(.13,.53),.06));
  float e=(pow(abs(p.x),.6)+pow(abs(p.y),.6)-.74)*.42;
  return a*uW[0]+b*uW[1]+c*uW[2]+d*uW[3]+e*uW[4];
}
void main(){
  vec2 p=(gl_FragCoord.xy*2.-uRes)/uRes.y;p*=1.28;
  vec2 w=p+(.014+uWob*.07)*vec2(sin(p.y*5.5+uTime*1.6),cos(p.x*5.-uTime*1.3));
  float d=shape(w);
  vec2 ex=vec2(.004,0.);vec2 g=vec2(shape(w+ex.xy)-d,shape(w+ex.yx)-d);vec2 n=normalize(g+1e-6);
  float px=2.56/uRes.y;float fill=smoothstep(px,-px,d);
  float inner=clamp(-d/.14,0.,1.);
  vec3 base=pal(clamp((p.x*.55-p.y*.45)*.55+.5+.08*sin(uTime*.4),0.,1.));
  vec2 l=normalize(vec2(-.5,.8)+uMouse*.6);
  float rim=1.-inner;
  vec3 col=base*(.5+.55*rim)+vec3(1.)*pow(max(dot(n,l),0.),3.)*rim*.5+base*inner*.12;
  float glow=exp(-max(d,0.)*6.5)*.26;
  vec3 outc=col*fill+base*glow*(1.-fill);
  gl_FragColor=vec4(outc,fill+glow*(1.-fill));
}`;
      try { U = program(gl, VS, FS); } catch (e) { console.warn(e); gl = null; }
    }
    if (gl) {
      const mouse = { x: 0, y: 0, tx: 0, ty: 0 }, w = new Float32Array(5);
      const size = () => { const s = canvas.clientWidth; canvas.width = canvas.height = Math.round(s * DPR); gl.viewport(0, 0, canvas.width, canvas.height); };
      const frame = now => {
        if (!visible) { running = false; return; }
        requestAnimationFrame(frame);
        mixT = clamp((now - mixStart) / 1100); const e = ease(mixT);
        w.fill(0); w[mixFrom] += 1 - e; w[mixTo] += e;
        mouse.x += (mouse.tx - mouse.x) * .08; mouse.y += (mouse.ty - mouse.y) * .08;
        gl.uniform2f(U.uRes, canvas.width, canvas.height);
        gl.uniform2f(U.uMouse, mouse.x, mouse.y);
        gl.uniform1f(U.uTime, now / 1000);
        gl.uniform1f(U.uWob, Math.sin(mixT * Math.PI));
        gl.uniform1fv(U.uW, w);
        gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      };
      kick = () => { if (visible && !running) { running = true; requestAnimationFrame(frame); } };
      new IntersectionObserver(es => { visible = es[0].isIntersecting; kick(); }, { rootMargin: '100px' }).observe(stage);
      stage.addEventListener('pointermove', e => { const r = stage.getBoundingClientRect(); mouse.tx = ((e.clientX - r.left) / r.width) * 2 - 1; mouse.ty = -(((e.clientY - r.top) / r.height) * 2 - 1); }, { passive: true });
      addEventListener('resize', size); size();
    } else {
      canvas.replaceWith(Object.assign(document.createElement('img'), { src: 'assets/rabbit.png', alt: '', className: 'co-gl', style: 'object-fit:contain;padding:14%' }));
    }
    // gentle auto-advance until the visitor takes over
    if (!FX.reduce) setInterval(() => { if (!touched && visible && !document.hidden) select((cur + 1) % N, false); }, 4200);
    if (!gl) new IntersectionObserver(es => { visible = es[0].isIntersecting; }).observe(stage);
  })();

  /* ================= 3. Four systems: scattered tools become one loop ================= */
  (function () {
    const stage = $('#chaos'); if (!stage) return;
    const cards = $$('.ch-card', stage), notes = $$('.ch-note', stage), svg = $('.ch-wires', stage), core = $('.ch-core', stage);
    const btn = $('#chaosBtn'), tabs = $$('.ch-tab'), claim = $('#chClaim'), desc = $('#chDesc');
    const POS = {
      wide: { chaos: [[14, 32, -9], [31, 74, 7], [45, 22, 11], [62, 70, -6], [79, 30, 8], [87, 76, -12]], notes: [[27, 16, -6], [50, 50, 4], [70, 46, -9], [15, 84, 5]],
              order: [[17, 28], [17, 52], [17, 76], [83, 28], [83, 52], [83, 76]] },
      tall: { chaos: [[26, 13, -8], [70, 21, 7], [30, 39, 10], [72, 50, -6], [27, 69, 8], [71, 83, -10]], notes: [[62, 7, -5], [52, 30, 4], [38, 59, -8], [55, 93, 5]],
              order: [[18, 14], [50, 14], [82, 14], [18, 86], [50, 86], [82, 86]] },
    };
    let state = 'chaos', scn = 'leads', pulses = [];
    const narrow = () => stage.clientWidth < 620;
    const place = () => {
      const P = narrow() ? POS.tall : POS.wide;
      cards.forEach((c, i) => {
        const p = state === 'order' ? P.order[i] : P.chaos[i];
        c.style.setProperty('--x', p[0] + '%'); c.style.setProperty('--y', p[1] + '%'); c.style.setProperty('--r', (state === 'order' ? 0 : p[2]) + 'deg'); c.style.setProperty('--n', i);
        c.style.left = ''; c.style.top = '';
      });
      notes.forEach((n, i) => { const p = P.notes[i]; n.style.setProperty('--x', p[0] + '%'); n.style.setProperty('--y', p[1] + '%'); n.style.setProperty('--r', p[2] + 'deg'); });
      wires();
    };
    const wires = () => {
      const W = stage.clientWidth, H = stage.clientHeight, P = narrow() ? POS.tall : POS.wide, tall = narrow();
      svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
      const pt = p => [p[0] / 100 * W, p[1] / 100 * H];
      let html = '<defs><linearGradient id="chGrad" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#32B7FF"/><stop offset=".5" stop-color="#575CFF"/><stop offset="1" stop-color="#E84DFF"/></linearGradient></defs>';
      [[0, 3], [1, 4], [2, 5], [0, 2], [3, 5], [1, 2]].forEach(([a, b]) => {
        const A = pt(P.chaos[a]), B = pt(P.chaos[b]);
        html += `<path class="tangle" d="M${A[0]},${A[1]} Q${(A[0] + B[0]) / 2 + 40},${(A[1] + B[1]) / 2 - 50} ${B[0]},${B[1]}"/>`;
      });
      const cw = core.offsetWidth / 2 + 6, chh = core.offsetHeight / 2 + 6, cx = W / 2, cy = H / 2;
      const ds = [];
      P.order.forEach((o, i) => {
        const c = cards[i], [x, y] = pt(o), hw = c.offsetWidth / 2 + 4, hh = c.offsetHeight / 2 + 4, input = i < 3;
        let d;
        if (!tall) {
          const x1 = input ? x + hw : cx + cw, x2 = input ? cx - cw : x - hw, y1 = input ? y : cy, y2 = input ? cy : y, m = (x1 + x2) / 2;
          d = `M${x1},${y1} C${m},${y1} ${m},${y2} ${x2},${y2}`;
        } else {
          const y1 = input ? y + hh : cy + chh, y2 = input ? cy - chh : y - hh, x1 = input ? x : cx, x2 = input ? cx : x, m = (y1 + y2) / 2;
          d = `M${x1},${y1} C${x1},${m} ${x2},${m} ${x2},${y2}`;
        }
        ds.push(d);
        html += `<path class="wire" pathLength="1" style="--i:${i}" d="${d}"/>`;
      });
      svg.innerHTML = html;
      pulses.forEach(p => p.remove());
      pulses = ds.map((d, i) => { const p = document.createElement('i'); p.className = 'ch-pulse'; p.style.setProperty('--i', i); p.style.offsetPath = `path('${d}')`; stage.appendChild(p); return p; });
    };
    const set = s => {
      state = s; stage.dataset.state = s; place();
      stage.setAttribute('aria-label', '');
    };
    const label = animate => {
      const D = window.AM_DICT; if (!D) return;
      const list = (D[`scn.${scn}.in`] || '').split('|').concat((D[`scn.${scn}.out`] || '').split('|'));
      cards.forEach((c, i) => {
        const a = $('.ch-card-a', c);
        if (a.textContent !== list[i]) { a.textContent = list[i] || ''; if (animate) { c.classList.remove('swap'); void c.offsetWidth; c.classList.add('swap'); } }
      });
      claim.textContent = D[`scn.${scn}.claim`]; desc.textContent = D[`scn.${scn}.desc`];
      requestAnimationFrame(wires);
    };
    tabs.forEach(t => t.addEventListener('click', () => {
      scn = t.dataset.scn; tabs.forEach(o => o.setAttribute('aria-selected', String(o === t))); label(true);
    }));
    btn.addEventListener('click', () => set(state === 'chaos' ? 'order' : 'chaos'));
    document.addEventListener('am:lang', () => label(false));

    // drag a piece: it follows the pointer; letting go connects the loop
    cards.forEach(c => {
      let sx = 0, sy = 0, moved = false, id = null;
      c.addEventListener('pointerdown', e => {
        if (state !== 'chaos') return;
        id = e.pointerId; c.setPointerCapture(id); sx = e.clientX; sy = e.clientY; moved = false; c.classList.add('dragging');
      });
      c.addEventListener('pointermove', e => {
        if (e.pointerId !== id) return;
        const r = stage.getBoundingClientRect();
        if (Math.hypot(e.clientX - sx, e.clientY - sy) > 6) moved = true;
        c.style.setProperty('--x', clamp((e.clientX - r.left) / r.width, .06, .94) * 100 + '%');
        c.style.setProperty('--y', clamp((e.clientY - r.top) / r.height, .08, .92) * 100 + '%');
      });
      const end = e => { if (e.pointerId !== id) return; id = null; c.classList.remove('dragging'); set('order'); };
      c.addEventListener('pointerup', end); c.addEventListener('pointercancel', end);
    });
    let rz = 0; addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(place, 120); });
    place(); label(false);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(wires);
  })();

  /* ================= 4. Work rail: drag, buttons, keyboard ================= */
  (function () {
    const rail = $('#wkRail'); if (!rail) return;
    const prev = $('#wkPrev'), next = $('#wkNext');
    const step = () => { const li = rail.querySelector('li'); return li ? li.getBoundingClientRect().width + parseFloat(getComputedStyle(rail).columnGap || 24) : 400; };
    const upd = () => { prev.disabled = rail.scrollLeft < 8; next.disabled = rail.scrollLeft > rail.scrollWidth - rail.clientWidth - 8; };
    prev.addEventListener('click', () => rail.scrollBy({ left: -step(), behavior: FX.reduce ? 'auto' : 'smooth' }));
    next.addEventListener('click', () => rail.scrollBy({ left: step(), behavior: FX.reduce ? 'auto' : 'smooth' }));
    rail.addEventListener('scroll', upd, { passive: true }); upd();
    rail.addEventListener('keydown', e => { if (e.key === 'ArrowRight') next.click(); if (e.key === 'ArrowLeft') prev.click(); });
    // mouse drag (touch scrolls natively)
    let down = false, sx = 0, sl = 0, moved = 0;
    rail.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse' || e.button !== 0) return; down = true; sx = e.clientX; sl = rail.scrollLeft; moved = 0; });
    addEventListener('pointermove', e => {
      if (!down) return;
      const dx = e.clientX - sx; moved = Math.max(moved, Math.abs(dx));
      if (moved > 6) { rail.classList.add('grabbing'); rail.scrollLeft = sl - dx; }
    });
    addEventListener('pointerup', () => { if (!down) return; down = false; setTimeout(() => rail.classList.remove('grabbing'), 0); });
    rail.addEventListener('click', e => { if (moved > 6) { e.preventDefault(); e.stopPropagation(); } }, true);
    rail.addEventListener('dragstart', e => e.preventDefault());
  })();
})();

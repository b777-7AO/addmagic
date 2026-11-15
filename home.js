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

  /* ================= 1. Living rabbit + spatial story ================= */
  const story = $('#story');
  (function () {
    if (!story) return;
    const stage = $('.story-stage', story), canvas = $('#rabbitGL');
    const beats = $$('.beat', story), dots = $$('.story-dots li', story), labels = $$('.story-nodes li', story);
    let gl = null, U = null;
    if (!FX.reduce) { try { gl = canvas.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'high-performance' }); } catch (e) {} }
    if (!gl) { story.classList.add('flat'); beats.forEach(b => b.classList.add('on')); return; }

    const FS = `precision highp float;
uniform vec2 uRes,uCenter,uMouse,uTexel;uniform float uScale,uTime,uNet,uIntro,uDpr,uDark;uniform sampler2D uTex;uniform vec2 uNodes[5];
const float ASP=0.9255;
${PAL}
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}
// additive on the dark stage, a tint on the light one
void lay(inout vec3 col,vec3 c,float k){col=mix(mix(col,c*.92,clamp(k,0.,1.)),col+c*k,uDark);}
vec4 rabbit(vec2 uv){if(uv.x<0.||uv.y<0.||uv.x>1.||uv.y>1.)return vec4(0.);return texture2D(uTex,uv);}
float lum(vec2 uv){return dot(rabbit(uv).rgb,vec3(.3333));}
void main(){
  vec2 fc=gl_FragCoord.xy;
  vec3 col=mix(vec3(.961,.961,.992),vec3(.0275,.0275,.051),uDark);
  // far layer: sparse stars with a little parallax
  vec2 sp=(fc+uMouse*14.*uDpr)/(uDpr*96.);vec2 id=floor(sp);vec2 f=fract(sp)-.5;float h=hash(id);
  vec2 o=(vec2(hash(id+1.3),hash(id+7.1))-.5)*.7;float tw=.5+.5*sin(uTime*(.5+h*1.4)+h*40.);
  col+=vec3(.72,.78,1.)*smoothstep(.028,0.,length(f-o))*step(.7,h)*tw*.5*uDark;
  vec2 p=(fc-uCenter)/uScale;
  // on the light stage a soft lavender wash sits behind the logo
  col=mix(col,vec3(.878,.859,1.),(1.-uDark)*smoothstep(.95,0.,length(p*vec2(.8,1.)))*.55*uIntro);
  // middle layer: two orbit lines around the logo with a travelling light
  vec2 q=rot(-.27)*(p-vec2(.02,-.25));
  float fade=uIntro*(1.-uNet*.75);
  for(int i=0;i<2;i++){float k=float(i);vec2 rad=vec2(.56+k*.2,.17+k*.07);
    float dist=abs(length(q/rad)-1.)*rad.y;float a=atan(q.y/rad.y,q.x/rad.x);
    float sw=pow(max(cos(a-uTime*(.32+k*.17)-k*2.4),0.),16.);
    lay(col,pal(.5+.5*cos(a+k)),smoothstep(1.6/uScale*uDpr,0.,dist)*(.14+.2*(1.-uDark)+sw*.8)*fade);
    lay(col,pal(.15+k*.6),sw*smoothstep(.03,0.,dist)*.22*fade);}
  // the network the logo turns into: five nodes, one per discipline
  if(uNet>.001){for(int i=0;i<5;i++){vec2 n=uNodes[i];float t=float(i)/4.;vec3 c=pal(t);
    vec2 pa=fc-uCenter,ba=n-uCenter;float hh=clamp(dot(pa,ba)/dot(ba,ba),0.,1.);float dl=length(pa-ba*hh);
    float rv=smoothstep(0.,1.,uNet*1.5-t*.5);
    col+=c*smoothstep(1.3*uDpr,0.,dl)*.3*step(hh,rv)*step(.16,hh);
    float dn=length(fc-n)/uDpr;col+=c*(smoothstep(6.5,5.,dn)+exp(-dn*.085)*.45)*rv;
    float pp=fract(uTime*.22+t*.7);col+=vec3(1.)*smoothstep(3.5*uDpr,0.,length(pa-ba*pp))*.55*rv*step(.16,pp);}}
  // near layer: the official logo, tilted toward the pointer and relit
  vec2 pt=p;pt.x*=1.-uMouse.x*.06*pt.y;pt.y*=1.-uMouse.y*.04*pt.x;pt-=uMouse*vec2(.012,.008);pt.y-=sin(uTime*.9)*.007;
  vec2 uv=vec2(pt.x/ASP+.5,.5-pt.y);
  vec4 t0=rabbit(uv);
  if(t0.a>.003){
    vec2 e=uTexel*1.8;
    vec3 n=normalize(vec3((lum(uv-vec2(e.x,0.))-lum(uv+vec2(e.x,0.)))*2.4,(lum(uv+vec2(0.,e.y))-lum(uv-vec2(0.,e.y)))*2.4,.3));
    vec3 L=normalize(vec3(uMouse.x*1.5-pt.x,uMouse.y*1.2-pt.y+.4,.75));
    vec3 c=t0.rgb*(.84+.46*dot(n,L));
    c+=vec3(1.)*pow(max(dot(reflect(-L,n),vec3(0.,0.,1.)),0.),20.)*.2*t0.a;
    // light running round the logo's own ring (only brightens pixels that are already there)
    vec2 rq=rot(-.27)*(pt-vec2(.02,-.255));vec2 rr=vec2(.39,.118);
    float band=smoothstep(.45,.04,abs(length(rq/rr)-1.));float ra=atan(rq.y/rr.y,rq.x/rr.x);
    c+=t0.rgb*band*pow(max(cos(ra-uTime*.75),0.),9.)*1.15;
    c*=1.+.06*sin(uTime*1.3);
    col=col*(1.-t0.a*uIntro)+c*uIntro;
  }
  gl_FragColor=vec4(col,1.);
}`;
    try { U = program(gl, VS, FS); } catch (e) { console.warn(e); story.classList.add('flat'); beats.forEach(b => b.classList.add('on')); return; }

    const tex = gl.createTexture(); let texReady = false;
    const img = new Image();
    img.onload = () => {
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.uniform2f(U.uTexel, 1 / img.width, 1 / img.height);
      texReady = true; stage.classList.add('gl-on'); FX.onReady(() => { introStart = performance.now(); });
    };
    img.src = 'assets/rabbit.png';

    // camera keyframes: [progress, centre x, centre y (from top), size (× viewport height), network]
    const KEYS = {
      wide: [[0, .73, .52, .8, 0], [.3, .7, .64, 1.5, 0], [.56, .27, .06, 1.9, 0], [.82, .5, .4, .4, 1], [1, .5, .4, .4, 1]],
      tall: [[0, .5, .25, .34, 0], [.3, .56, .36, .8, 0], [.56, .3, .08, 1.1, 0], [.82, .5, .34, .22, 1], [1, .5, .34, .22, 1]],
    };
    const cam = { x: .73, y: .5, s: .8, n: 0, d: 0 }, mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    let W = 0, H = 0, progress = 0, introStart = 0, running = false, beat = -1, started = false;
    const resize = () => {
      W = stage.clientWidth; H = stage.clientHeight;
      canvas.width = Math.round(W * DPR); canvas.height = Math.round(H * DPR);
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    const target = p => {
      const k = W / H < .85 ? KEYS.tall : KEYS.wide;
      let i = 0; while (i < k.length - 2 && p > k[i + 1][0]) i++;
      const a = k[i], b = k[i + 1], t = ease(clamp((p - a[0]) / (b[0] - a[0])));
      // keep the rabbit inside narrow windows on the opening beat
      const fit = Math.min(1, (W * .46) / (a[3] * H * .9255));
      return { x: a[1] + (b[1] - a[1]) * t, y: a[2] + (b[2] - a[2]) * t, s: (a[3] + (b[3] - a[3]) * t) * (i === 0 && W / H >= .85 ? fit + (1 - fit) * t : 1), n: a[4] + (b[4] - a[4]) * t };
    };
    const onScroll = () => {
      const r = story.getBoundingClientRect();
      progress = clamp(-r.top / (r.height - innerHeight));
      story.classList.toggle('moved', progress > .02);
      const b = progress < .21 ? 0 : progress < .45 ? 1 : progress < .7 ? 2 : 3;
      if (b !== beat) { beat = b; beats.forEach((el, i) => el.classList.toggle('on', i === b)); dots.forEach((el, i) => el.classList.toggle('on', i === b)); }
    };
    const nodes = new Float32Array(10);
    const frame = now => {
      if (!running) return;
      requestAnimationFrame(frame);
      if (!texReady) return;
      const t = target(progress);
      if (!started) { started = true; Object.assign(cam, t); } // open on the right frame, no fly-in from a default
      // the stage starts light and turns to night as the camera moves in
      const dk = ease(clamp((progress - .15) / .12)); cam.d += (dk - cam.d) * .12;
      if (stage.classList.contains('dark') !== cam.d > .5) { stage.classList.toggle('dark', cam.d > .5); FX.sync && FX.sync(); }
      cam.x += (t.x - cam.x) * .09; cam.y += (t.y - cam.y) * .09; cam.s += (t.s - cam.s) * .09; cam.n += (t.n - cam.n) * .09;
      mouse.x += (mouse.tx - mouse.x) * .06; mouse.y += (mouse.ty - mouse.y) * .06;
      const intro = introStart ? clamp((now - introStart) / 1700) : 0, ie = 1 - Math.pow(1 - intro, 3);
      const cx = cam.x * W, cy = cam.y * H, scale = cam.s * H * (.86 + .14 * ie);
      // network nodes sit on a tilted ellipse around the logo
      const rx = Math.min(W * .4, H * .62) * (.55 + .45 * cam.n), ry = rx * (W / H < .85 ? .9 : .46);
      for (let i = 0; i < 5; i++) {
        const a = -Math.PI / 2 + i * (Math.PI * 2 / 5) + .32;
        const nx = cx + Math.cos(a) * rx, ny = cy + Math.sin(a) * ry + Math.cos(a) * rx * .1;
        nodes[i * 2] = nx * DPR; nodes[i * 2 + 1] = (H - ny) * DPR;
        const l = labels[i]; if (l) { l.style.transform = `translate(${nx.toFixed(1)}px,${ny.toFixed(1)}px)`; l.style.opacity = clamp(cam.n * 1.6 - .5 - i * .05).toFixed(2); }
      }
      gl.uniform2f(U.uRes, canvas.width, canvas.height);
      gl.uniform2f(U.uCenter, cx * DPR, (H - cy) * DPR);
      gl.uniform1f(U.uScale, scale * DPR);
      gl.uniform2f(U.uMouse, mouse.x, mouse.y);
      gl.uniform1f(U.uTime, now / 1000);
      gl.uniform1f(U.uNet, cam.n);
      gl.uniform1f(U.uDark, cam.d);
      gl.uniform1f(U.uIntro, ie);
      gl.uniform1f(U.uDpr, DPR);
      gl.uniform2fv(U.uNodes, nodes);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    new IntersectionObserver(es => { const on = es[0].isIntersecting; if (on && !running) { running = true; requestAnimationFrame(frame); } else if (!on) running = false; }).observe(story);
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', () => { resize(); onScroll(); });
    if (FX.fine) addEventListener('pointermove', e => { mouse.tx = (e.clientX / innerWidth) * 2 - 1; mouse.ty = -((e.clientY / innerHeight) * 2 - 1); }, { passive: true });
    canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); running = false; story.classList.add('flat'); stage.classList.remove('gl-on'); beats.forEach(b => b.classList.add('on')); });
    resize(); onScroll();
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

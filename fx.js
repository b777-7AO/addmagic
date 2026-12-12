/* addmagic · site behaviour: menu, header state, accordions, contact form.
   (12.12.2026: loader, page portals, follower cursor, magnetic buttons and kinetic type removed.)
   Everything here is an enhancement: without this file every page still reads and links. */
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const root = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  // Fewer cores or a data-saver hint: keep transitions short and skip the heavy bits.
  const lite = reduce || (navigator.hardwareConcurrency || 8) <= 4 || (navigator.connection && navigator.connection.saveData);
  window.AMFX = { reduce, fine, lite };

  /* ---------- ready (no loader, no page portals: pages simply open) ---------- */
  const onReady = fn => fn();
  window.AMFX.onReady = onReady;
  root.classList.remove('first', 'arriving', 'arrived');
  root.classList.add('ready');
  try { sessionStorage.removeItem('am-portal'); } catch (e) {}
  addEventListener('pageshow', e => { if (e.persisted) root.classList.remove('menu-open'); });

  /* ---------- first visit of a session: a short loader, then one burst of confetti ---------- */
  if (root.classList.contains('am-loading')) {
    const t0 = performance.now(); let done = false;
    const confetti = () => {
      const c = document.createElement('canvas'); c.className = 'am-confetti'; c.setAttribute('aria-hidden', 'true'); document.body.appendChild(c);
      const dpr = Math.min(2, devicePixelRatio || 1), W = c.width = innerWidth * dpr, H = c.height = innerHeight * dpr, g = c.getContext('2d');
      const cols = ['#32B7FF', '#575CFF', '#934BFF', '#E84DFF', '#FFFFFF'];
      const P = Array.from({ length: lite ? 90 : 170 }, () => { const a = Math.random() * Math.PI * 2, v = (6 + Math.random() * 15) * dpr;
        return { x: W / 2, y: H / 2, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 5 * dpr, w: (5 + Math.random() * 7) * dpr, h: (3 + Math.random() * 5) * dpr, r: Math.random() * 6.28, vr: (Math.random() - .5) * .5, c: cols[(Math.random() * cols.length) | 0], round: Math.random() < .25 }; });
      const start = performance.now();
      const tick = now => { const t = (now - start) / 1000; g.clearRect(0, 0, W, H);
        P.forEach(p => { p.vx *= .985; p.vy = p.vy * .985 + .32 * dpr; p.x += p.vx; p.y += p.vy; p.r += p.vr;
          g.save(); g.globalAlpha = Math.max(0, 1 - t / 2.1); g.translate(p.x, p.y); g.rotate(p.r); g.fillStyle = p.c;
          if (p.round) { g.beginPath(); g.arc(0, 0, p.h, 0, 6.28); g.fill(); } else g.fillRect(-p.w / 2, -p.h / 2, p.w, p.h * (0.4 + 0.6 * Math.abs(Math.cos(p.r * 2)))); g.restore(); });
        if (t < 2.1) requestAnimationFrame(tick); else c.remove(); };
      requestAnimationFrame(tick);
    };
    const finish = () => { if (done) return; done = true;
      setTimeout(() => { root.classList.add('am-loaded'); try { sessionStorage.setItem('am-seen', '1'); } catch (e) {}
        confetti(); setTimeout(() => root.classList.remove('am-loading', 'am-loaded'), 700); }, Math.max(0, 900 - (performance.now() - t0))); };
    if (document.readyState === 'complete') finish(); else addEventListener('load', finish, { once: true });
    setTimeout(finish, 3000);   // never hold the page for a slow file
  }

  /* ---------- menu overlay ---------- */
  const menu = $('#menu'), menuBtn = $('#menuBtn');
  if (menu && menuBtn) {
    $$('.menu-links li', menu).forEach((li, i) => li.querySelector('a').style.setProperty('--i', i));
    const label = $('.menu-btn-label', menuBtn);
    const setMenu = open => {
      root.classList.toggle('menu-open', open); nav?.classList.toggle('dark', open); if (!open) requestAnimationFrame(onScroll);
      menuBtn.setAttribute('aria-expanded', String(open));
      menu.setAttribute('aria-hidden', String(!open));
      menu.inert = !open;
      if (label) { label.dataset.i18n = open ? 'nav.close' : 'nav.menu'; const d = window.AM_DICT; if (d) label.textContent = d[label.dataset.i18n]; }
      if (open) setTimeout(() => $('.menu-links a', menu)?.focus({ preventScroll: true }), 350);
    };
    menuBtn.addEventListener('click', () => setMenu(!root.classList.contains('menu-open')));
    addEventListener('keydown', e => { if (e.key === 'Escape' && root.classList.contains('menu-open')) { setMenu(false); menuBtn.focus(); } });
  }

  /* ---------- header state + scroll progress ---------- */
  const nav = $('.nav');
  let ticking = false;
  const onScroll = () => {
    ticking = false;
    const max = document.documentElement.scrollHeight - innerHeight;
    root.style.setProperty('--scroll', max > 0 ? (scrollY / max).toFixed(4) : 0);
    nav?.classList.toggle('scrolled', scrollY > 12);
    // the header takes the dark palette while it sits over a dark island (or the open menu)
    if (nav) {
      const y = nav.offsetHeight / 2;
      const over = root.classList.contains('menu-open') || $$('main .dark, footer.dark').some(el => { if (el.closest('.ch-stage')) return false; const r = el.getBoundingClientRect(); return r.top <= y && r.bottom >= y && r.width > innerWidth * .9; });
      nav.classList.toggle('dark', over);
    }
    $$('[data-parallax]').forEach(el => {
      const r = el.parentElement.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (innerHeight - r.top) / (innerHeight + r.height)));
      el.style.setProperty('--par', reduce ? 0 : p.toFixed(3));
    });
    $$('[data-drift]').forEach(el => {
      const r = el.getBoundingClientRect();
      const p = (innerHeight - r.top) / (innerHeight + r.height);
      el.style.transform = reduce ? '' : `translate3d(${(p - .5) * Number(el.dataset.drift) * 28}%,0,0)`;
    });
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  addEventListener('resize', onScroll);
  onScroll();
  window.AMFX.sync = onScroll;

  document.querySelectorAll('.kinetic').forEach(el => el.classList.add('in'));

  /* ---------- footer + generic reveals ---------- */
  const foot = $('.fx-footer');
  if (foot) new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting) { foot.classList.add('in'); o.disconnect(); } }), { threshold: .25 }).observe(foot);

  /* ---------- accordions ---------- */
  $$('.acc').forEach(acc => {
    const btn = $('.acc-h button', acc);
    btn.addEventListener('click', () => {
      const open = !acc.classList.contains('open');
      if (open) $$('.acc.open', acc.parentElement).forEach(o => { if (o !== acc) { o.classList.remove('open'); $('.acc-h button', o).setAttribute('aria-expanded', 'false'); } });
      acc.classList.toggle('open', open);
      btn.setAttribute('aria-expanded', String(open));
    });
  });
  if (location.hash) { const t = $(location.hash + '.acc'); if (t && !t.classList.contains('open')) $('.acc-h button', t).click(); }

  /* ---------- work cards: the hover preview scrolls the live page ---------- */
  const frames = () => $$('.work-frame').forEach(f => f.parentElement.style.setProperty('--fh', f.clientHeight + 'px'));
  frames(); addEventListener('resize', frames);

  /* ---------- contact form: composes an email, sends nothing itself ---------- */
  const form = $('#cform');
  if (form) {
    const wrap = form.closest('.cform-wrap'), err = $('.cform-err', form);
    const topic = new URLSearchParams(location.search).get('topic');
    if (topic) { const r = form.querySelector(`input[name="topic"][value="${CSS.escape(topic)}"]`); if (r) r.checked = true; }
    form.addEventListener('submit', e => {
      e.preventDefault();
      const d = new FormData(form), T = window.AM_DICT || {};
      const name = (d.get('name') || '').trim(), email = (d.get('email') || '').trim(), msg = (d.get('message') || '').trim();
      if (!name || !/^\S+@\S+\.\S+$/.test(email) || !msg) { err.textContent = T['cf.err'] || 'Please fill in your name, a valid email and a message.'; return; }
      err.textContent = '';
      const t = form.querySelector('input[name="topic"]:checked');
      const topicLabel = t ? t.nextElementSibling.textContent.trim() : '';
      const subject = (topicLabel ? topicLabel + ': ' : '') + name + (d.get('company') ? ' (' + d.get('company').trim() + ')' : '');
      const body = msg + '\n\n' + name + '\n' + email + (d.get('company') ? '\n' + d.get('company').trim() : '');
      location.href = 'mailto:hello@addmagic.de?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
      wrap.classList.add('sent');
      $('.cform-done', wrap)?.focus?.();
    });
    $('#cformAgain')?.addEventListener('click', () => { wrap.classList.remove('sent'); form.reset(); form.querySelector('input')?.focus(); });
  }
})();

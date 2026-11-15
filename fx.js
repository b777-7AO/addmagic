/* addmagic · experience layer: loader, orbital portal transitions, menu overlay,
   cursor, magnetic buttons, kinetic type, accordions, work previews, contact form.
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

  /* ---------- loader + ready ---------- */
  let ready = false;
  const whenReady = [];
  const onReady = fn => (ready ? fn() : whenReady.push(fn));
  window.AMFX.onReady = onReady;
  const setReady = () => { if (ready) return; ready = true; root.classList.add('ready'); whenReady.forEach(f => f()); };
  const loader = $('.loader');
  if (root.classList.contains('first') && loader && !reduce) {
    const t0 = performance.now();
    const done = () => {
      const wait = Math.max(0, 750 - (performance.now() - t0));
      setTimeout(() => { loader.classList.add('out'); try { sessionStorage.setItem('am-seen', '1'); } catch (e) {} setReady(); }, wait);
    };
    if (document.readyState === 'complete') done(); else addEventListener('load', done, { once: true });
    setTimeout(done, 2200); // never hold the page for a slow asset
  } else {
    root.classList.remove('first');
    try { sessionStorage.setItem('am-seen', '1'); } catch (e) {}
    setReady();
  }

  /* ---------- orbital portal between pages ---------- */
  const nativeVT = 'onpagereveal' in window && !reduce; // cross-document view transitions
  if (nativeVT) root.classList.add('vt');
  if (root.classList.contains('arriving')) {
    try { sessionStorage.removeItem('am-portal'); } catch (e) {}
    requestAnimationFrame(() => requestAnimationFrame(() => root.classList.add('arrived')));
    setTimeout(() => root.classList.remove('arriving', 'arrived'), 900);
  }
  addEventListener('pageshow', e => { if (e.persisted) root.classList.remove('leaving', 'arriving', 'arrived', 'menu-open'); });
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href]');
    if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (a.target === '_blank' || a.hasAttribute('download')) return;
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin || !/\.html$|\/$/.test(url.pathname)) return;
    if (url.pathname === location.pathname) return; // same page (hash links scroll normally)
    const x = e.clientX || innerWidth / 2, y = e.clientY || innerHeight / 2;
    try { sessionStorage.setItem('am-portal', JSON.stringify({ x: Math.round(x), y: Math.round(y) })); } catch (err) {}
    if (nativeVT || reduce) return; // the browser (or nothing) handles the visual
    e.preventDefault();
    root.style.setProperty('--px', x + 'px'); root.style.setProperty('--py', y + 'px');
    root.classList.add('leaving');
    setTimeout(() => { location.href = a.href; }, lite ? 260 : 480);
  });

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

  /* ---------- cursor: a ring that follows; the native cursor is never hidden ---------- */
  if (fine && !reduce) {
    const cur = $('.cursor'), lab = $('.cursor-label');
    if (cur) {
      root.classList.add('has-cursor');
      let x = innerWidth / 2, y = innerHeight / 2, tx = x, ty = y, shown = false;
      const word = k => (window.AM_DICT && window.AM_DICT['cursor.' + k]) || '';
      const state = el => {
        if (!el || !el.closest) return '';
        if (el.closest('input,textarea,select,[contenteditable],.case-shot-win')) return 'hidden';
        const c = el.closest('[data-cursor]');
        if (c) return c.dataset.cursor;
        if (el.closest('[data-magnetic]')) return 'magnet';
        if (el.closest('a,button,summary,label')) return 'link';
        return '';
      };
      addEventListener('pointermove', e => {
        if (e.pointerType && e.pointerType !== 'mouse') return;
        tx = e.clientX; ty = e.clientY;
        if (!shown) { shown = true; x = tx; y = ty; }
        const s = state(e.target);
        if (cur.dataset.state !== s) { cur.dataset.state = s; lab.textContent = word(s); }
      }, { passive: true });
      addEventListener('pointerdown', () => cur.classList.add('down'));
      addEventListener('pointerup', () => cur.classList.remove('down'));
      document.addEventListener('mouseleave', () => { cur.dataset.state = 'hidden'; });
      const loop = () => {
        x += (tx - x) * .2; y += (ty - y) * .2;
        cur.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0)`;
        requestAnimationFrame(loop);
      };
      loop();
    }

    /* magnetic buttons */
    $$('[data-magnetic]').forEach(el => {
      let raf = 0;
      el.addEventListener('pointermove', e => {
        const r = el.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width / 2)) / r.width, dy = (e.clientY - (r.top + r.height / 2)) / r.height;
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(() => { el.style.transform = `translate(${(dx * 14).toFixed(1)}px,${(dy * 10).toFixed(1)}px)`; });
      });
      el.addEventListener('pointerleave', () => { cancelAnimationFrame(raf); el.style.transform = ''; });
    });
  }

  /* ---------- kinetic type: masked words or drifting characters ---------- */
  const split = el => {
    const mode = el.dataset.split || 'words';
    let n = 0;
    const walk = node => {
      Array.from(node.childNodes).forEach(ch => {
        if (ch.nodeType === 3) {
          const frag = document.createDocumentFragment();
          ch.textContent.split(/(\s+)/).forEach(tok => {
            if (!tok) return;
            if (/^\s+$/.test(tok)) { frag.appendChild(document.createTextNode(' ')); return; }
            const w = document.createElement('span'); w.className = 'w';
            if (mode === 'chars') {
              w.style.overflow = 'visible';
              Array.from(tok).forEach(c => { const s = document.createElement('span'); s.className = 'c'; s.textContent = c; s.style.setProperty('--d', n++ * 26); w.appendChild(s); });
            } else {
              const i = document.createElement('i'); i.textContent = tok; i.style.setProperty('--d', n++ * 60); w.appendChild(i);
            }
            frag.appendChild(w);
          });
          node.replaceChild(frag, ch);
        } else if (ch.nodeType === 1 && !ch.classList.contains('w')) walk(ch);
      });
    };
    el.setAttribute('aria-label', el.textContent.replace(/\s+/g, ' ').trim());
    walk(el);
  };
  const kin = $$('.kinetic');
  const splitAll = () => kin.forEach(el => { if (!$('.w', el) || el.dataset.dirty) { delete el.dataset.dirty; split(el); } });
  if (!reduce) {
    splitAll();
    document.addEventListener('am:lang', () => { kin.forEach(el => { if (!$('.w', el)) split(el); else if (el.querySelector('[data-i18n]:not(:has(.w))')) split(el); }); });
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { onReady(() => e.target.classList.add('in')); io.unobserve(e.target); } }), { threshold: .3 });
    kin.forEach(el => io.observe(el));
  } else kin.forEach(el => el.classList.add('in'));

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

  /* work index: preview follows the pointer */
  const list = $('#wlist'), prev = $('.wpreview');
  if (list && prev && fine) {
    const img = $('img', prev);
    let px = 0, py = 0, tx = 0, ty = 0, on = false, raf = 0;
    const tick = () => { px += (tx - px) * .14; py += (ty - py) * .14; prev.style.left = px + 'px'; prev.style.top = py + 'px'; raf = on || Math.abs(tx - px) > .5 ? requestAnimationFrame(tick) : 0; };
    $$('.wrow', list).forEach(row => {
      row.addEventListener('pointerenter', e => {
        img.src = row.dataset.preview;
        prev.classList.remove('on'); void prev.offsetWidth; // restart the scroll
        prev.style.setProperty('--ph', prev.clientHeight + 'px');
        prev.classList.add('on'); on = true;
        if (!px) { px = e.clientX; py = e.clientY; }
        if (!raf) raf = requestAnimationFrame(tick);
      });
      row.addEventListener('pointerleave', () => { prev.classList.remove('on'); on = false; });
    });
    list.addEventListener('pointermove', e => { tx = e.clientX + Math.min(260, innerWidth - e.clientX - 280); ty = e.clientY; }, { passive: true });
  }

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

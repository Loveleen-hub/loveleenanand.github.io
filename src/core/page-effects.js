/**
 * Shared page behaviour for every page in the portfolio:
 * marquee, scroll reveals, progress bar, sticky nav, floating back button,
 * draggable strips, auto-playing videos and an image lightbox.
 *   App.pageEffects.init({ marquee: ['Word', 'Word'] });
 */
(function (App) {
  const STAR = '<svg viewBox="0 0 100 100" aria-hidden="true"><path fill="currentColor" d="M50 0c3 26 10 38 50 50-40 12-47 24-50 50-3-26-10-38-50-50C40 38 47 26 50 0z"/></svg>';
  let io = null;

  function marquee(words) {
    const mq = document.getElementById('mq');
    if (!mq || !words || !words.length) return;
    const run = words.map((w) => '<span>' + w + STAR + '</span>').join('');
    mq.innerHTML = run + run + run + run;
  }

  function observe(root) {
    const els = (root || document).querySelectorAll('.rv');
    if (!('IntersectionObserver' in window)) { els.forEach((el) => el.classList.add('in')); return; }
    if (!io) {
      io = new IntersectionObserver((es) => {
        es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    }
    els.forEach((el) => io.observe(el));
  }

  function replay(root) {
    root.querySelectorAll('.rv').forEach((el) => el.classList.remove('in'));
    observe(root);
  }

  function chrome() {
    const prog = document.getElementById('prog');
    const nav = document.querySelector('nav.top');
    const back = document.querySelector('.back-btn');
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - innerHeight;
      if (prog) prog.style.transform = 'scaleX(' + (h > 0 ? scrollY / h : 0) + ')';
      if (nav) nav.classList.toggle('stuck', scrollY > 10);
      if (back) back.classList.toggle('show', scrollY > 600);
    };
    addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  function strips() {
    document.querySelectorAll('.strip').forEach((strip) => {
      const step = () => { const f = strip.querySelector('figure'); return f ? f.getBoundingClientRect().width + 28 : 400; };
      const go = (dir) => strip.scrollBy({ left: dir * step(), behavior: 'smooth' });
      if (strip.id) {
        document.querySelectorAll('[data-strip-prev="' + strip.id + '"]').forEach((b) => b.addEventListener('click', () => go(-1)));
        document.querySelectorAll('[data-strip-next="' + strip.id + '"]').forEach((b) => b.addEventListener('click', () => go(1)));
      }
      strip.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight') { e.preventDefault(); go(1); }
        if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); }
      });
      let down = false, moved = false, sx = 0, sl = 0;
      strip.addEventListener('pointerdown', (e) => {
        if (e.pointerType !== 'mouse') return;
        down = true; moved = false; sx = e.clientX; sl = strip.scrollLeft;
        strip.style.scrollSnapType = 'none'; strip.style.cursor = 'grabbing';
      });
      addEventListener('pointermove', (e) => {
        if (!down) return;
        if (Math.abs(e.clientX - sx) > 5) moved = true;
        strip.scrollLeft = sl - (e.clientX - sx);
      });
      addEventListener('pointerup', () => { if (!down) return; down = false; strip.style.scrollSnapType = ''; strip.style.cursor = ''; });
      strip.addEventListener('click', (e) => { if (moved) { e.stopPropagation(); e.preventDefault(); moved = false; } }, true);
      strip.addEventListener('dragstart', (e) => e.preventDefault());
    });
  }

  function videos() {
    const vids = document.querySelectorAll('video');
    vids.forEach((v) => { v.muted = true; });
    if (!('IntersectionObserver' in window)) return;
    const vo = new IntersectionObserver((es) => {
      es.forEach((e) => {
        const v = e.target;
        if (e.isIntersecting) { const p = v.play && v.play(); if (p && p.catch) p.catch(() => {}); } else v.pause();
      });
    }, { threshold: 0.2 });
    vids.forEach((v) => vo.observe(v));
  }

  function lightbox() {
    const sel = '.bframe img, .ph img, .strip.wide-strip img, img[data-zoom]';
    if (!document.querySelector(sel)) return;
    const lb = document.createElement('div');
    lb.id = 'lb';
    lb.setAttribute('role', 'dialog');
    lb.setAttribute('aria-modal', 'true');
    lb.innerHTML = '<button type="button" aria-label="Close">✕</button><img alt=""><p class="cap"></p>';
    document.body.appendChild(lb);
    const img = lb.querySelector('img'), cap = lb.querySelector('.cap');
    const close = () => { lb.classList.remove('open'); document.body.style.overflow = ''; };
    document.addEventListener('click', (e) => {
      const t = e.target.closest(sel);
      if (!t || lb.contains(t)) return;
      img.src = t.currentSrc || t.src; img.alt = t.alt || ''; cap.textContent = t.alt || '';
      lb.scrollTop = 0; lb.classList.add('open'); document.body.style.overflow = 'hidden';
    });
    lb.addEventListener('click', close);
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
  }

  // Phone frames: screens shorter than a phone are fitted, not cropped.
  function fitPhones(root) {
    (root || document).querySelectorAll('.ph img').forEach((img) => {
      const check = () => { if (img.naturalWidth && img.naturalHeight / img.naturalWidth < 2) img.classList.add('fit'); };
      if (img.complete) check(); else img.addEventListener('load', check, { once: true });
    });
  }

  App.pageEffects = {
    init(opts) {
      opts = opts || {};
      marquee(opts.marquee);
      chrome();
      observe(document);
      strips();
      videos();
      if (opts.lightbox !== false) lightbox();
      fitPhones(document);
    },
    observe,
    replay,
    fitPhones,
  };
})(window.App);

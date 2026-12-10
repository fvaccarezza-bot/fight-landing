/* small shared touches for index.html and giveaway.html (styles in magic.css) */
(() => {
  /* LIVE SIGNUP COUNT: set this to the real number of people on the list (from Ben).
     While it is 0 nothing is shown: never put a made-up number here. */
  const LIST_COUNT = 0;

  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ready = fn => document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', fn) : fn();

  /* signup success: FX.ok(msgEl, text) swaps the message for the fist + sparks badge */
  window.FX = {
    ok(m, text) {
      let s = '';
      for (let i = 0; i < 8; i++) s += '<i style="--a:' + i * 45 + 'deg"></i>';
      m.className = 'wl-msg';
      m.innerHTML = '<span class="okb"><span class="okf" aria-hidden="true"><b></b>' + s + '</span><span class="okt"></span></span>';
      m.querySelector('.okt').textContent = text;
    }
  };

  ready(() => {
    /* countdown digits drop in when they change (giveaway #cd and the home banner) */
    const cells = document.querySelectorAll('.cd-row b, .gwb-cd b');
    if (cells.length && !reduce && 'animate' in Element.prototype) {
      const mo = new MutationObserver(list => {
        for (const r of list) {
          const b = r.target.nodeType === 1 ? r.target : r.target.parentElement;
          if (!b || b.textContent === b.dataset.v) continue;
          const first = b.dataset.v === undefined;
          b.dataset.v = b.textContent;
          if (first || b.textContent === '--') continue;
          b.animate([{ translate: '0 -45%', opacity: 0, scale: '1 .7' }, { translate: '0 6%', opacity: 1, scale: '1 1.06', offset: .6 }, { translate: '0 0', opacity: 1, scale: '1 1' }], { duration: 380, easing: 'cubic-bezier(.2,.8,.3,1)' });
        }
      });
      cells.forEach(b => mo.observe(b, { childList: true, characterData: true, subtree: true }));
    }

    /* giveaway: stamp a fighter "Closed" once entries for their giveaway have closed (same dates as the countdown) */
    const CLOSES = { 'anthony pettis': '2027-01-06T23:59:59-05:00', 'mike perry': '2027-01-13T23:59:59-05:00', 'bo nickal': '2027-01-27T23:59:59-05:00' };
    const tags = document.querySelectorAll('.hf-tag');
    if (tags.length) {
      const stamp = () => tags.forEach(t => {
        const end = CLOSES[(t.querySelector('b')?.textContent || '').trim().toLowerCase()];
        t.classList.toggle('closed', !!end && Date.now() > new Date(end).getTime());
      });
      stamp(); setInterval(stamp, 60000);
    }

    /* live signup count above the email forms, counting up once on screen */
    if (LIST_COUNT > 0) {
      document.querySelectorAll('form[data-wl]').forEach(f => {
        const p = document.createElement('p');
        p.className = 'wl-count';
        p.innerHTML = 'Join <b>0</b> fans already on the list';
        f.before(p);
        const b = p.querySelector('b'), fmt = n => n.toLocaleString('en-US');
        if (reduce || !('IntersectionObserver' in window)) { b.textContent = fmt(LIST_COUNT); return; }
        const io = new IntersectionObserver(es => {
          if (!es[0].isIntersecting) return;
          io.disconnect();
          const t0 = performance.now(), D = 1400;
          const step = t => { const k = Math.min(1, (t - t0) / D); b.textContent = fmt(Math.round(LIST_COUNT * (1 - Math.pow(1 - k, 3)))); if (k < 1) requestAnimationFrame(step); };
          requestAnimationFrame(step);
        });
        io.observe(p);
      });
    }

    /* tab title: calls you back when you switch tabs */
    const title = document.title;
    document.addEventListener('visibilitychange', () => { document.title = document.hidden ? "🥊 Come back, the fight's on" : title; });
  });
})();

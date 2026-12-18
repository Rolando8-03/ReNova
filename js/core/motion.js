/* ==========================================================
   ReNova · Animaciones al hacer scroll (sin dependencias)
   Dueño: Colaborador 1 (Fundaciones)
   Atributos:
     data-reveal        aparece suavemente al entrar en pantalla
     data-stagger       numera a los hijos (--i) para que aparezcan en cascada
     data-count="128"   el número cuenta desde 0 (data-prefix / data-suffix opcionales)
     data-grow[="y"]    barra de gráfica que crece
   Todo se desactiva con "reducir movimiento" del sistema.
   ========================================================== */
(function () {
  const R = window.ReNova;
  const { $$, fmt } = R.ui;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.documentElement.classList.add('js');

  function countUp(el) {
    const end = parseFloat(el.dataset.count) || 0;
    const pre = el.dataset.prefix || '', suf = el.dataset.suffix || '';
    if (reduced) { el.textContent = pre + fmt.num(end) + suf; return; }
    const t0 = performance.now(), dur = 1400;
    (function tick(t) {
      const p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3);
      el.textContent = pre + fmt.num(Math.round(end * e)) + suf;
      if (p < 1) requestAnimationFrame(tick);
    })(t0);
  }

  const io = 'IntersectionObserver' in window && !reduced
    ? new IntersectionObserver((entries) => entries.forEach((en) => {
        if (!en.isIntersecting) return;
        show(en.target);
        io.unobserve(en.target);
      }), { threshold: 0.12, rootMargin: '0px 0px -5% 0px' })
    : null;

  function show(el) {
    el.classList.add('is-in');
    if (el.dataset.count !== undefined && !el.dataset.counted) { el.dataset.counted = '1'; countUp(el); }
    el.dispatchEvent(new CustomEvent('reveal'));
  }

  function scan(root = document) {
    $$('[data-stagger]', root).forEach((p) => [...p.children].forEach((c, i) => c.style.setProperty('--i', i)));
    $$('[data-reveal], [data-count], [data-grow]', root).forEach((el) => {
      if (el.dataset.watched) return;
      el.dataset.watched = '1';
      io ? io.observe(el) : show(el);
    });
  }

  R.motion = { scan, countUp, reduced };
})();

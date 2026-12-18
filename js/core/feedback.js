/* ==========================================================
   ReNova · Feedback: modal accesible, avisos (toast) y confeti
   Dueño: Colaborador 5 (Solicitudes)
   ========================================================== */
(function () {
  const R = (window.ReNova = window.ReNova || {});
  const { $, $$, esc, icon } = R.ui;

  /* ---------- Modal ---------- */
  let lastFocus = null;
  function openModal(id) {
    const modal = document.getElementById(id);
    if (!modal) return;
    lastFocus = document.activeElement;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('is-locked');
    setTimeout(() => {
      const f = modal.querySelector('[autofocus], input:not([type=hidden]), textarea, select, .btn, button');
      f && f.focus({ preventScroll: true });
    }, 60);
  }
  function closeModal(modal) {
    if (typeof modal === 'string') modal = document.getElementById(modal);
    if (!modal || !modal.classList.contains('is-open')) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    if (!$('.modal.is-open')) document.body.classList.remove('is-locked');
    lastFocus && lastFocus.focus && lastFocus.focus({ preventScroll: true });
  }
  document.addEventListener('click', (e) => {
    const c = e.target.closest('[data-close]');
    if (c) closeModal(c.closest('.modal'));
    const o = e.target.closest('[data-open-modal]');
    if (o) openModal(o.dataset.openModal);
  });
  document.addEventListener('keydown', (e) => {
    const open = $$('.modal.is-open').pop();
    if (!open) return;
    if (e.key === 'Escape') closeModal(open);
    if (e.key === 'Tab') {
      const f = $$('a, button, input, textarea, select, [tabindex]:not([tabindex="-1"])', open).filter((el) => !el.disabled && el.offsetParent !== null);
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  /* ---------- Toast ---------- */
  function toast(msg, ico = 'check') {
    let zone = $('.toast-zone');
    if (!zone) {
      zone = document.createElement('div');
      zone.className = 'toast-zone';
      zone.setAttribute('role', 'status');
      zone.setAttribute('aria-live', 'polite');
      document.body.appendChild(zone);
    }
    const t = document.createElement('div');
    t.className = 'toast';
    t.innerHTML = `${icon(ico)}<span>${esc(msg)}</span>`;
    zone.appendChild(t);
    setTimeout(() => { t.classList.add('is-leaving'); setTimeout(() => t.remove(), 260); }, 3400);
  }

  /* ---------- Confeti (solo para celebrar algo que el usuario logró) ---------- */
  function confetti(originEl) {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const c = document.createElement('canvas');
    c.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:500';
    const dpr = Math.min(devicePixelRatio || 1, 2);
    c.width = innerWidth * dpr; c.height = innerHeight * dpr;
    document.body.appendChild(c);
    const ctx = c.getContext('2d');
    ctx.scale(dpr, dpr);
    const r = originEl ? originEl.getBoundingClientRect() : { left: innerWidth / 2, top: innerHeight / 2, width: 0, height: 0 };
    const ox = r.left + r.width / 2, oy = r.top + r.height / 2;
    const colors = ['#1F7A4D', '#7FD3A6', '#FFC83D', '#3157C8', '#B8460D'];
    const parts = Array.from({ length: 60 }, () => {
      const a = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 0.9, v = 7 + Math.random() * 7;
      return { x: ox, y: oy, vx: Math.cos(a) * v, vy: Math.sin(a) * v, r: Math.random() * 6, vr: (Math.random() - 0.5) * 0.3, s: 6 + Math.random() * 6, c: colors[(Math.random() * colors.length) | 0] };
    });
    let f = 0;
    (function tick() {
      ctx.clearRect(0, 0, innerWidth, innerHeight);
      parts.forEach((p) => {
        p.vy += 0.3; p.vx *= 0.99; p.x += p.vx; p.y += p.vy; p.r += p.vr;
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.fillStyle = p.c;
        ctx.beginPath(); ctx.ellipse(0, 0, p.s, p.s * 0.45, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();
      });
      if (++f < 110) requestAnimationFrame(tick); else c.remove();
    })();
  }

  Object.assign(R.ui, { openModal, closeModal, toast, confetti });
})();

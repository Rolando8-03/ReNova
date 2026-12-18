/* ==========================================================
   ReNova · Utilidades DOM, formato e iconos (base de R.ui)
   Dueño: Colaborador 1 (Fundaciones)
   ========================================================== */
(function () {
  const R = (window.ReNova = window.ReNova || {});
  R.ui = R.ui || {};

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = (str = '') => String(str).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* Icono de Flaticon UIcons (regular rounded): icon('search') -> <i class="fi fi-rr-search"> */
  const icon = (name, extra = '') => `<i class="fi fi-rr-${name}${extra ? ' ' + extra : ''}" aria-hidden="true"></i>`;

  const fmt = {
    money: (n) => 'C$ ' + Number(n || 0).toLocaleString('es-NI'),
    num: (n) => Number(n || 0).toLocaleString('es-NI'),
    ago(iso) {
      const s = (Date.now() - new Date(iso).getTime()) / 1000;
      if (s < 3600) return 'hace ' + Math.max(1, Math.round(s / 60)) + ' min';
      if (s < 86400) return 'hace ' + Math.round(s / 3600) + ' h';
      const d = Math.round(s / 86400);
      return d === 1 ? 'ayer' : 'hace ' + d + ' días';
    },
    precio(m) {
      if (m.modalidad === 'venta') return fmt.money(m.precio);
      if (m.modalidad === 'intercambio') return 'Para intercambiar';
      return 'Gratis';
    },
  };

  /* Pasar un dato a la siguiente página (sirve sin servidor y dentro de la vista previa) */
  const handoff = {
    set(key, value) { try { sessionStorage.setItem('renova:' + key, JSON.stringify(value)); } catch (e) {} },
    take(key) {
      try {
        const v = sessionStorage.getItem('renova:' + key);
        sessionStorage.removeItem('renova:' + key);
        return v ? JSON.parse(v) : null;
      } catch (e) { return null; }
    },
  };

  Object.assign(R.ui, { $, $$, esc, icon, fmt, handoff });
})();

/* ==========================================================
   ReNova · Impacto (objetivo 6: registrar y dar seguimiento)
   Dueño: Colaborador 2 (Inicio + Impacto)
   ========================================================== */
(function () {
  const R = window.ReNova;
  const { $, esc, icon, fmt } = R.ui;
  const META = 250;
  const COLOR = { donacion: 'var(--don)', intercambio: 'var(--int)', venta: 'var(--ven)' };
  const VERBO = { donacion: 'Donado', intercambio: 'Intercambiado', venta: 'Vendido' };

  const demo = $('#show-demo');

  function render() {
    const s = R.store.stats(demo.checked);
    $('#data-note').textContent = demo.checked
      ? 'Datos ficticios para mostrar cómo funciona el tablero.'
      : 'Entregas confirmadas en este navegador.';

    /* Meta */
    const pct = Math.min(100, (s.total / META) * 100);
    const g = $('#g-total'); g.dataset.count = s.total; delete g.dataset.counted; delete g.dataset.watched;
    $('#g-bar').style.setProperty('--w', pct + '%');
    $('#g-left').textContent = s.total >= META ? '¡Meta cumplida! 🎉' : `Faltan ${fmt.num(META - s.total)} para llegar a la meta (${Math.round(pct)}%).`;

    /* KPIs */
    $('#kpis').innerHTML = [
      ['trash', s.kg, ' kg', 'de residuos evitados (aprox.)'],
      ['leaf', s.co2, ' kg', 'de CO₂ evitado (aprox.)'],
      ['piggy-bank', s.ahorro, '', 'córdobas ahorrados por estudiantes (aprox.)'],
      ['box-open', s.disponibles, '', 'materiales disponibles ahora'],
    ].filter(([ic]) => !demo.checked || ic !== 'box-open').map(([ic, n, suf, l]) => `<div class="panel kpi" data-reveal><span class="kpi__ico">${icon(ic)}</span><b data-count="${n}" data-suffix="${suf}">0</b><span>${l}</span></div>`).join('');

    /* Por modalidad */
    const tot = s.total || 1;
    $('#by-mod').innerHTML = Object.entries(R.MODALIDADES).map(([k, v], i) => `
      <div class="hbar" style="--c:${COLOR[k]}"><span class="hbar__label">${icon(R.MOD_ICON[k])} ${v}</span>
        <span class="hbar__track"><span class="hbar__fill" data-grow style="--w:${(s.porTipo[k] / tot) * 100}%; --i:${i}"></span></span><b>${s.porTipo[k]}</b></div>`).join('');

    /* Por mes */
    const max = Math.max(1, ...s.meses.map((m) => m.donacion + m.intercambio + m.venta));
    $('#by-month').setAttribute('aria-label', 'Materiales por mes: ' + s.meses.map((m) => `${m.label} ${m.donacion + m.intercambio + m.venta}`).join(', '));
    $('#by-month').innerHTML = s.meses.map((m, i) => {
      const t = m.donacion + m.intercambio + m.venta;
      return `<div class="col"><b>${t}</b><div class="col__stack" data-grow="y" style="--h:${(t / max) * 100}%; --i:${i}">${['donacion', 'intercambio', 'venta'].map((k) => (m[k] ? `<span style="flex:${m[k]};background:${COLOR[k]}"></span>` : '')).join('')}</div><small>${m.label}</small></div>`;
    }).join('');

    /* Por categoría */
    const cmax = Math.max(1, ...Object.values(s.porCategoria));
    $('#by-cat').innerHTML = Object.entries(R.CATEGORIAS).sort((a, b) => s.porCategoria[b[0]] - s.porCategoria[a[0]]).map(([k, v], i) => `
      <div class="hbar"><span class="hbar__label">${R.catImg(k, '', '')} ${v}</span>
        <span class="hbar__track"><span class="hbar__fill" data-grow style="--w:${(s.porCategoria[k] / cmax) * 100}%; --i:${i}"></span></span><b>${s.porCategoria[k]}</b></div>`).join('');

    /* Actividad */
    $('#feed').innerHTML = s.recientes.map((t, i) => `
      <li style="--i:${i}" class="${demo.checked ? '' : 'is-yours'}"><span class="feed__img">${R.catImg(t.categoria, '', '')}</span>
        <span class="feed__t">${esc(t.titulo)}<small>${VERBO[t.tipo]}</small></span><span class="feed__when">${fmt.ago(t.fecha)}</span></li>`).join('') || '<li class="muted">Todavía no hay entregas confirmadas.</li>';
    R.motion.scan(document);
  }

  demo.addEventListener('change', render);
  addEventListener('storage', (event) => { if (!demo.checked && event.key === 'renova:v1:actividad') render(); });
  render();
})();

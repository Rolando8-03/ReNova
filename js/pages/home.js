/* ==========================================================
   ReNova · Inicio
   Dueño: Colaborador 2 (Inicio + Impacto)
   ========================================================== */
(function () {
  const R = window.ReNova;
  const { $, $$, icon, fmt, card, handoff } = R.ui;
  const s = R.store.stats();

  /* Buscador: lleva la búsqueda a la página Buscar */
  const go = (q) => { handoff.set('q', q); location.href = 'explorar.html'; };
  $('#home-search').addEventListener('submit', (e) => { e.preventDefault(); go($('#home-q').value.trim()); });
  $$('[data-q]').forEach((b) => b.addEventListener('click', () => go(b.dataset.q)));

  $('#hero-total').dataset.count = s.total;

  /* Categorías con cuántos materiales hay disponibles */
  const disponibles = R.store.materiales().filter(R.store.disponible);
  $('#home-cats').innerHTML = Object.entries(R.CATEGORIAS).map(([k, v]) => {
    const n = disponibles.filter((m) => m.categoria === k).length;
    return `<a class="cat-tile" href="explorar.html" data-cat="${k}" data-reveal>${R.catImg(k, 'cat', '')}<span>${v}</span><small>${n} ${n === 1 ? 'disponible' : 'disponibles'}</small></a>`;
  }).join('');
  $('#home-cats').addEventListener('click', (e) => {
    const a = e.target.closest('[data-cat]');
    if (a) handoff.set('cat', a.dataset.cat);
  });

  /* Recién publicados: abre el detalle en Buscar */
  const latest = disponibles.slice(0, 4);
  $('#latest').innerHTML = latest.map((m, i) => card(m, i)).join('');
  $$('#latest .item-card').forEach((c) => c.setAttribute('data-reveal', ''));
  $('#latest').addEventListener('click', (e) => {
    const c = e.target.closest('.item-card');
    if (!c) return;
    handoff.set('open', c.dataset.id);
    location.href = 'explorar.html';
  });

  /* Cifras de impacto */
  $('#home-stats').innerHTML = [
    ['recycle', s.total, '', 'materiales con segunda vida'],
    ['trash', s.kg, ' kg', 'de residuos evitados (aprox.)'],
    ['piggy-bank', s.ahorro, '', 'córdobas ahorrados por estudiantes (aprox.)'],
  ].map(([ic, n, suf, label]) => `<div class="istat">${icon(ic)}<b data-count="${n}" data-suffix="${suf}">0</b><span>${label}</span></div>`).join('');

  R.motion.scan(document);
})();

/* ==========================================================
   ReNova · Buscar materiales (filtros, orden, animación FLIP y detalle)
   Dueño: Colaborador 3 (Explorar)
   ========================================================== */
(function () {
  const R = window.ReNova;
  const { $, $$, esc, icon, fmt, card, badge, media, handoff } = R.ui;
  const reduced = R.motion.reduced;

  const state = { q: '', mod: 'todo', cat: 'todas', estado: 0, orden: 'recientes' };
  const norm = (s) => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

  /* ---------- Opciones de filtro ---------- */
  const radio = (name, value, label, extra = '', count = '') => `
    <label class="fopt"><input type="radio" name="${name}" value="${value}"><span class="fopt__dot"></span>${extra}<span>${label}</span>${count !== '' ? `<small>${count}</small>` : ''}</label>`;

  function renderFilters() {
    const all = R.store.materiales().filter(R.store.disponible);
    const byMod = (k) => all.filter((m) => m.modalidad === k).length;
    const byCat = (k) => all.filter((m) => m.categoria === k && (state.mod === 'todo' || m.modalidad === state.mod)).length;
    $('#f-mod').innerHTML = radio('mod', 'todo', 'Todas las opciones', icon('apps'), all.length)
      + radio('mod', 'donacion', 'Gratis (donación)', icon('gift'), byMod('donacion'))
      + radio('mod', 'intercambio', 'Intercambio', icon('exchange'), byMod('intercambio'))
      + radio('mod', 'venta', 'Comprar', icon('tags'), byMod('venta'));
    $('#f-cat').innerHTML = radio('cat', 'todas', 'Todas', icon('apps'))
      + Object.entries(R.CATEGORIAS).map(([k, v]) => radio('cat', k, v, R.catImg(k, '', ''), byCat(k))).join('');
    $('#f-estado').innerHTML = [[0, 'Cualquier estado'], [2, 'Buen estado o mejor'], [3, 'Como nuevo o mejor'], [4, 'Solo nuevos']]
      .map(([v, l]) => radio('estado', v, l)).join('');
    syncFilters();
  }
  function syncFilters() {
    $(`input[name="mod"][value="${state.mod}"]`).checked = true;
    $(`input[name="cat"][value="${state.cat}"]`).checked = true;
    $(`input[name="estado"][value="${state.estado}"]`).checked = true;
    $('#orden').value = state.orden;
    $('#q').value = state.q;
    $('#q-clear').hidden = !state.q;
    const n = (state.mod !== 'todo') + (state.cat !== 'todas') + (state.estado > 0) + (!!state.q);
    $('#filters-count').textContent = n || '';
  }

  /* ---------- Filtrar y ordenar ---------- */
  function filtered() {
    const q = norm(state.q);
    const list = R.store.materiales().filter((m) =>
      m.estadoPublicacion !== 'entregado' &&
      (state.mod === 'todo' || m.modalidad === state.mod) &&
      (state.cat === 'todas' || m.categoria === state.cat) &&
      (R.ESTADO_NIVEL[m.estado] || 0) >= state.estado &&
      (!q || norm([m.titulo, m.descripcion, R.CATEGORIAS[m.categoria], m.autor].join(' ')).includes(q))
    );
    if (state.orden === 'precio') list.sort((a, b) => (a.modalidad === 'venta' ? a.precio : 0) - (b.modalidad === 'venta' ? b.precio : 0));
    else if (state.orden === 'estado') list.sort((a, b) => R.ESTADO_NIVEL[b.estado] - R.ESTADO_NIVEL[a.estado]);
    else list.sort((a, b) => b.fecha.localeCompare(a.fecha));
    return list.sort((a, b) => (a.estadoPublicacion === 'reservado') - (b.estadoPublicacion === 'reservado'));
  }

  /* Chips que muestran qué filtros están puestos (y permiten quitarlos) */
  function renderActive() {
    const chips = [];
    if (state.q) chips.push(['q', `“${esc(state.q)}”`]);
    if (state.mod !== 'todo') chips.push(['mod', R.MODALIDADES[state.mod]]);
    if (state.cat !== 'todas') chips.push(['cat', R.CATEGORIAS[state.cat]]);
    if (state.estado > 0) chips.push(['estado', 'Estado mínimo']);
    $('#active').innerHTML = chips.map(([k, l]) => `<button class="chip chip--remove" type="button" data-remove="${k}" aria-label="Quitar filtro ${l}">${l} ${icon('cross-small')}</button>`).join('');
  }

  /* ---------- Render con animación FLIP (las tarjetas se deslizan a su nuevo lugar) ---------- */
  const grid = $('#results');
  function render(animate = true) {
    const before = new Map($$('.item-card', grid).map((c) => [c.dataset.id, c.getBoundingClientRect()]));
    const list = filtered();
    grid.innerHTML = list.map((m, i) => card(m, i)).join('');
    $('#empty').hidden = list.length > 0;
    $('#count').textContent = list.length === 1 ? '1 material encontrado' : `${list.length} materiales encontrados`;
    renderActive();
    syncFilters();
    if (!animate || reduced || !grid.animate) return;
    $$('.item-card', grid).forEach((c, i) => {
      const prev = before.get(c.dataset.id);
      if (prev) {
        const now = c.getBoundingClientRect();
        const dx = prev.left - now.left, dy = prev.top - now.top;
        if (dx || dy) c.animate([{ transform: `translate(${dx}px, ${dy}px)` }, { transform: 'none' }], { duration: 500, easing: 'cubic-bezier(.22,1,.36,1)' });
      } else {
        c.animate([{ opacity: 0, transform: 'translateY(16px)' }, { opacity: 1, transform: 'none' }], { duration: 420, delay: Math.min(i, 8) * 40, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'backwards' });
      }
    });
  }

  /* ---------- Eventos de filtros ---------- */
  $('.filters').addEventListener('change', (e) => {
    const { name, value } = e.target;
    if (name === 'mod') { state.mod = value; renderFilters(); }
    if (name === 'cat') state.cat = value;
    if (name === 'estado') state.estado = +value;
    render();
  });
  $('#orden').addEventListener('change', (e) => { state.orden = e.target.value; render(); });
  let t;
  $('#q').addEventListener('input', (e) => { clearTimeout(t); t = setTimeout(() => { state.q = e.target.value.trim(); render(); }, 200); });
  $('#search-form').addEventListener('submit', (e) => { e.preventDefault(); state.q = $('#q').value.trim(); render(); });
  $('#q-clear').addEventListener('click', () => { state.q = ''; render(); $('#q').focus(); });
  const clearAll = () => { Object.assign(state, { q: '', mod: 'todo', cat: 'todas', estado: 0 }); renderFilters(); render(); };
  $('#clear-all').addEventListener('click', clearAll);
  $('[data-clear]').addEventListener('click', clearAll);
  $('#active').addEventListener('click', (e) => {
    const b = e.target.closest('[data-remove]');
    if (!b) return;
    const k = b.dataset.remove;
    if (k === 'q') state.q = '';
    if (k === 'mod') { state.mod = 'todo'; renderFilters(); }
    if (k === 'cat') state.cat = 'todas';
    if (k === 'estado') state.estado = 0;
    render();
  });
  /* En celular los filtros empiezan cerrados para ver resultados primero */
  if (matchMedia('(max-width: 960px)').matches) $('#filters-box').open = false;

  /* ---------- Detalle ---------- */
  function openDetail(id) {
    const m = R.store.material(id);
    if (!m) return;
    const nivel = R.ESTADO_NIVEL[m.estado];
    const disponible = R.store.disponible(m);
    const propio = R.store.esPropio(m);
    const fotos = m.fotos || [];
    const verbo = { donacion: 'Lo quiero (gratis)', intercambio: 'Proponer un intercambio', venta: 'Lo quiero comprar' }[m.modalidad];
    $('#detail-content').innerHTML = `
      <div class="detail">
        <div class="detail__media" data-modalidad="${m.modalidad}">
          ${fotos.length ? `<img class="photo" id="d-photo" src="${fotos[0]}" alt="Foto de ${esc(m.titulo)}">` : R.catImg(m.categoria, 'cat', R.CATEGORIAS[m.categoria])}
          ${fotos.length > 1 ? `<div class="detail__thumbs">${fotos.map((f, i) => `<button type="button" data-foto="${i}" aria-current="${i === 0}" aria-label="Ver foto ${i + 1}"><img src="${f}" alt=""></button>`).join('')}</div>` : ''}
        </div>
        <div class="detail__info">
          <div style="--i:0">${badge(m.modalidad)}</div>
          <h2 id="d-title" style="--i:1">${esc(m.titulo)}</h2>
          <p class="detail__price" style="--i:2">${fmt.precio(m)}</p>
          <ul class="facts" style="--i:3">
            <li>${icon('shield-check')}<div><strong>Estado: ${R.ESTADOS[m.estado]}</strong><div class="meter" aria-hidden="true">${[1, 2, 3, 4].map((n) => `<span class="${n <= nivel ? 'on' : ''}"></span>`).join('')}</div></div></li>
            <li>${icon('info')}<span>${esc(m.descripcion)}</span></li>
            ${m.modalidad === 'intercambio' && m.busca ? `<li>${icon('exchange')}<span><strong>A cambio busca:</strong> ${esc(m.busca)}</span></li>` : ''}
            <li>${icon('user')}<span>Publicado por <strong>${esc(m.autor)}</strong> (${esc(m.carrera)}) · ${fmt.ago(m.fecha)}</span></li>
          </ul>
          <div id="d-action" style="--i:4">
            ${!disponible ? `<div class="reserved">${icon('check')} ${m.estadoPublicacion === 'entregado' ? 'Este material ya fue entregado.' : 'Este material está reservado.'}</div>` : ''}
            ${propio ? `<a class="btn btn--lg btn--block" href="actividad.html#${m.id}">${icon('user')} Gestionar publicación</a>` : ''}
            ${disponible && !propio ? `<button class="btn btn--lg btn--block" type="button" id="want">${icon(R.MOD_ICON[m.modalidad])} ${verbo}</button>
              <p class="note" style="margin-top:12px">${icon('info')}<span>La reserva queda registrada en Mi actividad de este navegador.</span></p>` : ''}
          </div>
        </div>
      </div>`;
    R.ui.openModal('detail');

    const thumbs = $('.detail__thumbs');
    thumbs && thumbs.addEventListener('click', (e) => {
      const b = e.target.closest('[data-foto]');
      if (!b) return;
      $('#d-photo').src = fotos[+b.dataset.foto];
      $$('[data-foto]').forEach((x) => x.setAttribute('aria-current', x === b));
    });

    const want = $('#want');
    want && want.addEventListener('click', () => {
      $('#d-action').innerHTML = `
        <form class="want form" novalidate>
          <div class="field">
            <label class="field__label" for="w-name">Tu nombre</label>
            <input class="input" id="w-name" autocomplete="name" placeholder="Ej. Ana López">
            <span class="field__error">${icon('exclamation')} Escribí tu nombre para que sepan quién lo pide.</span>
          </div>
          <div class="field">
            <label class="field__label" for="w-msg">Mensaje <small>opcional</small></label>
            <textarea class="textarea" id="w-msg" rows="3" placeholder="${m.modalidad === 'intercambio' ? 'Te puedo ofrecer…' : '¡Hola! Me sirve para…'}"></textarea>
          </div>
          <button class="btn btn--block" type="submit">${icon('paper-plane')} Enviar pedido</button>
        </form>`;
      const form = $('.want');
      $('#w-name').focus();
      form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const name = $('#w-name'), f = name.closest('.field');
        if (name.value.trim().length < 2) { f.classList.remove('is-invalid'); void f.offsetWidth; f.classList.add('is-invalid'); name.focus(); return; }
        const submit = form.querySelector('button');
        submit.disabled = true;
        const reserva = await R.store.reservar(m.id, { nombre: name.value.trim(), mensaje: $('#w-msg').value.trim() });
        submit.disabled = false;
        if (!reserva) { R.ui.toast('No se pudo hacer la reserva. Revisá si el material sigue disponible.', 'exclamation'); return; }
        R.ui.confetti(form.querySelector('button'));
        R.ui.closeModal('detail');
        R.ui.toast('Reserva guardada. Podés ver su estado en Mi actividad.');
        setTimeout(() => { renderFilters(); render(); }, 200);
      });
    });
  }
  grid.addEventListener('click', (e) => { const c = e.target.closest('.item-card'); if (c) openDetail(c.dataset.id); });

  /* ---------- Entrada desde otras páginas ---------- */
  state.q = handoff.take('q') || '';
  const cat = handoff.take('cat'); if (cat && R.CATEGORIAS[cat]) state.cat = cat;
  const h = location.hash.slice(1);
  if (R.MODALIDADES[h]) state.mod = h;
  renderFilters();
  render(false);
  if (!reduced && grid.animate) $$('.item-card', grid).forEach((c, i) => c.animate([{ opacity: 0, transform: 'translateY(20px)' }, { opacity: 1, transform: 'none' }], { duration: 500, delay: 100 + Math.min(i, 10) * 50, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'backwards' }));
  const toOpen = handoff.take('open') || (R.store.material(h) ? h : null);
  if (toOpen) setTimeout(() => openDetail(toOpen), 250);
  R.motion.scan(document);
})();

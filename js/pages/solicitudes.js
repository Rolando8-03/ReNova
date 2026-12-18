/* ==========================================================
   ReNova · Pedidos de materiales
   Dueño: Colaborador 5 (Solicitudes)
   ========================================================== */
(function () {
  const R = window.ReNova;
  const { $, $$, esc, icon, fmt } = R.ui;
  const PREF = { cualquiera: 'Cualquier forma', donacion: 'Regalado', intercambio: 'Intercambio', venta: 'Comprarlo' };
  const state = { f: 'abiertas', cat: 'todas' };

  const catOpts = Object.entries(R.CATEGORIAS).map(([k, v]) => `<option value="${k}">${v}</option>`).join('');
  $('#req-cat').insertAdjacentHTML('beforeend', catOpts);
  $('#r-cat').innerHTML = catOpts;

  function stats() {
    const all = R.store.solicitudes(), open = all.filter((s) => !s.resuelta);
    $('#req-stats').innerHTML = [
      ['megaphone', open.length, 'pedidos sin resolver', ''],
      ['flame', open.filter((s) => s.urgencia === 'alta').length, 'urgentes', 'rstat--hot'],
      ['hand-holding-heart', all.reduce((a, s) => a + s.ofertas.length, 0), 'ofertas recibidas', ''],
      ['check', all.filter((s) => s.resuelta).length, 'resueltos', ''],
    ].map(([ic, n, l, cls]) => `<div class="rstat ${cls}" data-reveal>${icon(ic)}<b>${n}</b><span>${l}</span></div>`).join('');
    R.motion.scan($('#req-stats'));
  }

  function item(s, isNew) {
    const urg = s.urgencia === 'alta' ? `<span class="badge badge--urgente">${icon('flame')} Urgente</span>` : '';
    const propia = R.store.esPropio(s);
    const n = s.ofertas.length;
    const pref = s.modalidad !== 'cualquiera' ? `<span class="badge badge--${s.modalidad}">${icon(R.MOD_ICON[s.modalidad])} ${PREF[s.modalidad]}</span>` : `<span class="badge">${PREF.cualquiera}</span>`;
    return `
      <article class="req${s.resuelta ? ' is-resolved' : ''}${isNew ? ' is-new' : ''}" data-id="${s.id}" data-reveal>
        <div class="req__img">${R.catImg(s.categoria, '', R.CATEGORIAS[s.categoria])}</div>
        <div class="req__main">
          <div class="req__badges">${s.resuelta ? `<span class="badge badge--ok">${icon('check')} Resuelto</span>` : s.aceptada ? '<span class="badge">En coordinación</span>' : urg}${pref}</div>
          <h3>${esc(s.titulo)}</h3>
          ${s.detalle ? `<p>${esc(s.detalle)}</p>` : ''}
          <span class="req__who">${esc(s.autor)} · ${esc(s.carrera)} · ${fmt.ago(s.fecha)}</span>
        </div>
        <div class="req__foot">
          <span class="req__offers"><b>${n}</b>${n === 1 ? 'oferta' : 'ofertas'}</span>
          ${propia ? `<a class="btn btn--sm btn--light" href="actividad.html#${s.id}">Gestionar pedido</a>` : ''}
          ${!propia && !s.resuelta && !s.aceptada ? `<button class="btn btn--sm" type="button" data-offer="${s.id}">${icon('hand-holding-heart')} Yo lo tengo</button>` : ''}
        </div>
      </article>`;
  }

  function list() {
    return R.store.solicitudes().filter((s) =>
      (state.cat === 'todas' || s.categoria === state.cat) &&
      ((state.f === 'abiertas' && !s.resuelta) || (state.f === 'resueltas' && s.resuelta) || (state.f === 'urgentes' && !s.resuelta && s.urgencia === 'alta')));
  }

  function render(newId) {
    const items = list();
    $('#req-list').innerHTML = items.length
      ? items.map((s) => item(s, s.id === newId)).join('')
      : `<div class="empty req-empty">${R.catImg('cuadernos', '', '')}<h3>No hay pedidos aquí</h3><p>Probá con otra pestaña o categoría, o hacé el primer pedido.</p><button class="btn" type="button" data-open-modal="new-req">${icon('plus')} Pedir un material</button></div>`;
    $$('#req-list [data-reveal]').forEach((el, i) => el.style.setProperty('--i', Math.min(i, 8)));
    R.motion.scan($('#req-list'));
    stats();
  }

  $('#tabs').addEventListener('click', (e) => {
    const b = e.target.closest('[data-f]');
    if (!b) return;
    state.f = b.dataset.f;
    $$('#tabs [data-f]').forEach((x) => x.setAttribute('aria-selected', x === b));
    render();
  });
  $('#req-cat').addEventListener('change', (e) => { state.cat = e.target.value; render(); });

  function need(el) {
    const f = el.closest('.field');
    if (el.value.trim().length >= 2) { f.classList.remove('is-invalid'); return true; }
    f.classList.remove('is-invalid'); void f.offsetWidth; f.classList.add('is-invalid');
    return false;
  }

  $('#req-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const ok = [need($('#r-titulo')), need($('#r-autor')), need($('#r-carrera'))];
    if (ok.includes(false)) { $('.field.is-invalid .input', e.target).focus(); return; }
    let t = $('#r-titulo').value.trim();
    if (!/^(necesito|busco)\b/i.test(t)) t = 'Necesito ' + t.charAt(0).toLowerCase() + t.slice(1);
    const submit = e.target.querySelector('button[type=submit]');
    submit.disabled = true;
    const s = await R.store.addSolicitud({
      titulo: t, categoria: $('#r-cat').value, urgencia: $('#r-urg').value,
      modalidad: $('input[name="r-mod"]:checked').value, detalle: $('#r-det').value.trim(),
      autor: $('#r-autor').value.trim(), carrera: $('#r-carrera').value.trim(),
    });
    submit.disabled = false;
    if (!s) { R.ui.toast('No se pudo guardar el pedido en este navegador.', 'exclamation'); return; }
    e.target.reset();
    R.ui.closeModal('new-req');
    state.f = 'abiertas'; state.cat = 'todas'; $('#req-cat').value = 'todas';
    $$('#tabs [data-f]').forEach((x) => x.setAttribute('aria-selected', x.dataset.f === 'abiertas'));
    render(s.id);
    const el = $(`.req[data-id="${s.id}"]`);
    el && el.scrollIntoView({ block: 'center', behavior: R.motion.reduced ? 'auto' : 'smooth' });
    R.ui.toast('Tu pedido ya está publicado.', 'megaphone');
  });

  let offerId = null;
  let linkedMaterial = null;

  function openOffer(id, material = null) {
    const pedido = R.store.solicitudes().find((s) => s.id === id);
    if (!pedido || pedido.resuelta || pedido.aceptada || R.store.esPropio(pedido)) return;
    offerId = id;
    linkedMaterial = material;
    $('#offer-form').reset();
    $('#of-what').textContent = pedido.titulo;
    $('#o-linked').hidden = !material;
    $('#o-linked-name').textContent = material ? material.titulo : '';
    $('#o-mod').disabled = Boolean(material);
    const defaultMode = pedido.modalidad === 'cualquiera' ? '' : pedido.modalidad;
    $('#o-mod').value = material ? material.modalidad : defaultMode;
    if (material) $('#o-name').value = material.autor;
    R.ui.openModal('offer');
  }

  $('#req-list').addEventListener('click', (e) => {
    const button = e.target.closest('[data-offer]');
    if (button) openOffer(button.dataset.offer);
  });
  $('#offer-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const ok = [need($('#o-name')), need($('#o-msg')), need($('#o-mod'))];
    if (ok.includes(false)) { $('.field.is-invalid .input, .field.is-invalid .textarea, .field.is-invalid .select', e.target).focus(); return; }
    const submit = e.target.querySelector('button[type=submit]');
    submit.disabled = true;
    const s = await R.store.ofrecer(offerId, {
      nombre: $('#o-name').value.trim(), mensaje: $('#o-msg').value.trim(),
      modalidad: $('#o-mod').value, materialId: linkedMaterial ? linkedMaterial.id : null,
    });
    submit.disabled = false;
    if (!s) { R.ui.toast('No se pudo guardar la oferta. Revisá si el pedido sigue abierto.', 'exclamation'); return; }
    R.ui.closeModal('offer');
    render();
    R.ui.toast('Oferta guardada en este navegador.', 'hand-holding-heart');
  });

  render();
  const params = new URLSearchParams(location.search);
  const material = R.store.material(params.get('material'));
  if (material && R.store.coincidencias(material).some((s) => s.id === params.get('ofrecer'))) {
    openOffer(params.get('ofrecer'), material);
  }
  R.motion.scan(document);
})();

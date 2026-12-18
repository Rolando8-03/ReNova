/* ReNova · Gestión de publicaciones, pedidos y entregas */
(function () {
  const R = window.ReNova;
  const { store } = R;
  const { $, esc, badge } = R.ui;
  const labels = { disponible: 'Disponible', reservado: 'Reservado', entregado: 'Entregado' };
  const main = $('#main');

  function coord(tipo, item) {
    const cita = item.cita || {};
    return `
      <form class="form" data-entrega="${tipo}" data-item="${item.id}">
        <div class="row-2">
          <div class="field">
            <label for="lugar-${item.id}" class="field__label">Punto de entrega en el campus</label>
            <input class="input" id="lugar-${item.id}" name="lugar" minlength="3" maxlength="100" required placeholder="Ej. Entrada de la biblioteca" value="${esc(cita.lugar || '')}">
          </div>
          <div class="field">
            <label for="fecha-${item.id}" class="field__label">Fecha y hora acordadas <small>opcional</small></label>
            <input class="input" id="fecha-${item.id}" name="fecha" type="datetime-local" value="${esc(cita.fecha || '')}">
          </div>
        </div>
        <div class="activity-actions">
          <button class="btn btn--light btn--sm" type="submit" value="guardar">Guardar coordinación</button>
          <button class="btn btn--sm" type="submit" value="confirmar">Confirmar entrega</button>
          <button class="btn btn--ghost btn--sm" type="button" data-cancel="${tipo}" data-item="${item.id}">Cancelar reserva</button>
        </div>
      </form>`;
  }

  function citaText(item) {
    const cita = item.cita || (item.entrega && { lugar: item.entrega.lugar, fecha: item.entrega.cita });
    if (!cita) return '';
    const fecha = cita.fecha && new Date(cita.fecha).toLocaleString('es-NI', { dateStyle: 'medium', timeStyle: 'short' });
    return `<p class="muted small">Punto de entrega <strong>${esc(cita.lugar)}</strong>${fecha ? ` · ${esc(fecha)}` : ''}</p>`;
  }

  function publication(material) {
    const { estadoPublicacion = 'disponible', contacto, solicitudId } = material;
    if (estadoPublicacion === 'entregado') return citaText(material);
    if (estadoPublicacion === 'reservado') {
      if (solicitudId) return '<p class="muted">Está vinculado a una oferta aceptada. Quien publicó el pedido gestiona la entrega.</p>';
      const note = contacto ? `<p><strong>${esc(contacto.nombre)}</strong>${contacto.mensaje ? ` · ${esc(contacto.mensaje)}` : ''}</p>` : '';
      return note + coord('material', material);
    }

    const matches = store.coincidencias(material);
    if (!matches.length) return '';
    return `<div><strong>Pedidos que coinciden</strong><ul class="activity-matches">
      ${matches.map((s) => `<li><a href="solicitudes.html?ofrecer=${s.id}&amp;material=${material.id}">Ofrecer para «${esc(s.titulo)}»</a></li>`).join('')}
    </ul></div>`;
  }

  function request(item) {
    if (item.resuelta) return citaText(item);
    if (!item.ofertas.length) return '<p class="muted">Este pedido todavía no tiene ofertas.</p>';

    const selected = item.ofertas.find((o) => o.id === item.aceptada);
    const visible = selected ? [selected] : item.ofertas;
    return `<ul class="activity-offers">${visible.map((o) => {
      const material = o.materialId && store.material(o.materialId);
      const available = !o.materialId || (material && store.disponible(material));
      return `<li>
        <p><strong>${esc(o.nombre)}</strong> · ${esc(R.MODALIDADES[o.modalidad] || 'Modalidad sin especificar')}${material ? ` · ${esc(material.titulo)}` : ''}</p>
        <p>${esc(o.mensaje)}</p>
        ${o.cancelada ? '<p class="muted">Oferta cancelada</p>' : selected ? '' : `<button class="btn btn--sm btn--light" type="button" data-accept="${o.id}" data-item="${item.id}" ${available && o.modalidad ? '' : 'disabled'}>Aceptar oferta</button>`}
      </li>`;
    }).join('')}</ul>${selected ? coord('pedido', item) : ''}`;
  }

  function itemCard(id, title, status, body = '') {
    return `<article class="panel activity-item" id="${id}">
      <div class="activity-item__head"><h3>${esc(title)}</h3><span class="badge">${esc(status)}</span></div>
      ${body}
    </article>`;
  }

  function render() {
    const materials = store.materiales();
    const requests = store.solicitudes();
    $('#my-materials').innerHTML = materials.filter(store.esPropio).map((m) => (
      itemCard(m.id, m.titulo, labels[m.estadoPublicacion] || labels.disponible, badge(m.modalidad) + publication(m))
    )).join('') || '<p class="muted">Todavía no has publicado materiales.</p>';

    $('#my-requests').innerHTML = requests.filter(store.esPropio).map((s) => (
      itemCard(s.id, s.titulo, s.resuelta ? 'Resuelto' : s.aceptada ? 'En coordinación' : 'Abierto', request(s))
    )).join('') || '<p class="muted">Todavía no has hecho pedidos.</p>';

    const reserves = materials.filter((m) => m.contacto?.perfil === store.perfil() || m.entrega?.solicitante === store.perfil()).map((m) => (
      itemCard(`reserva-${m.id}`, m.titulo, labels[m.estadoPublicacion], citaText(m))
    ));
    const offers = requests.flatMap((s) => s.ofertas.filter((o) => o.perfil === store.perfil()).map((o) => {
      const status = o.cancelada ? 'Cancelada' : s.aceptada === o.id ? (s.resuelta ? 'Entregado' : 'Aceptada') : s.resuelta ? 'Pedido resuelto' : 'En espera';
      return itemCard(`oferta-${o.id}`, s.titulo, status, `<p>${esc(o.mensaje)}</p>` + (s.aceptada === o.id ? citaText(s) : ''));
    }));
    $('#my-outgoing').innerHTML = [...reserves, ...offers].join('') || '<p class="muted">Todavía no has hecho reservas ni enviado ofertas.</p>';
  }

  const profile = $('#activity-profile');
  profile.value = store.perfil();
  profile.addEventListener('change', () => { store.cambiarPerfil(profile.value); render(); });

  function feedback(result, message, id) {
    if (!result) { R.ui.toast('No se pudo guardar el cambio. Revisá el estado actual.', 'exclamation'); return; }
    render();
    document.getElementById(id)?.querySelector('h3')?.scrollIntoView({ block: 'nearest' });
    R.ui.toast(message);
  }

  main.addEventListener('click', async (event) => {
    const button = event.target.closest('[data-accept], [data-cancel]');
    if (!button) return;
    const { accept, cancel, item } = button.dataset;
    button.disabled = true;
    const result = accept ? await store.aceptarOferta(item, accept) : await store.ajustarEntrega(cancel, item);
    button.disabled = false;
    feedback(result, accept ? 'Oferta aceptada. Ya podés coordinar la entrega.' : 'Reserva cancelada.', item);
  });

  main.addEventListener('submit', async (event) => {
    const form = event.target.closest('[data-entrega]');
    if (!form) return;
    event.preventDefault();
    const confirmar = event.submitter?.value === 'confirmar';
    const { entrega, item } = form.dataset;
    const buttons = [...form.querySelectorAll('button')];
    buttons.forEach((button) => { button.disabled = true; });
    const result = await store.ajustarEntrega(entrega, item, {
      lugar: form.elements.lugar.value,
      fecha: form.elements.fecha.value,
      confirmar,
    });
    buttons.forEach((button) => { button.disabled = false; });
    feedback(result, confirmar ? 'Entrega confirmada y registrada en Impacto.' : 'Coordinación guardada.', item);
  });

  addEventListener('storage', (event) => {
    if (event.key === 'renova:v1:actividad') render();
  });
  render();
  document.getElementById(location.hash.slice(1))?.scrollIntoView();
})();

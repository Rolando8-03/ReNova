/* ==========================================================
   ReNova · Tarjeta de material
   Dueño: Colaborador 3 (Explorar)
   La tarjeta completa es un enlace/botón; además tiene un botón
   "Ver detalles" explícito para quien no sabe que puede tocarla.
   ========================================================== */
(function () {
  const R = (window.ReNova = window.ReNova || {});
  const { esc, fmt, icon } = R.ui;

  function badge(mod) {
    return `<span class="badge badge--${mod}">${icon(R.MOD_ICON[mod])} ${R.MODALIDADES[mod]}</span>`;
  }

  function media(m) {
    if (m.fotos && m.fotos.length) return `<img class="photo" src="${m.fotos[0]}" alt="Foto de ${esc(m.titulo)}" loading="lazy">`;
    return R.catImg(m.categoria, 'cat', R.CATEGORIAS[m.categoria]);
  }

  function card(m, i = 0, opts = {}) {
    const status = { reservado: 'RESERVADO', entregado: 'ENTREGADO' }[m.estadoPublicacion];
    return `
      <article class="item-card${status ? ' is-reserved' : ''}" data-id="${m.id}" data-modalidad="${m.modalidad}" style="--i:${i}">
        <div class="item-card__media">
          ${media(m)}
          ${badge(m.modalidad)}
          ${status ? `<span class="item-card__status">${status}</span>` : ''}
        </div>
        <div class="item-card__body">
          <h3 class="item-card__title">${esc(m.titulo)}</h3>
          <p class="item-card__meta">${icon('shield-check')} ${R.ESTADOS[m.estado]} · ${R.CATEGORIAS[m.categoria]}</p>
          <p class="item-card__price">${fmt.precio(m)}</p>
          <p class="item-card__meta">${icon('user')} ${esc(m.autor)} · ${fmt.ago(m.fecha)}</p>
        </div>
        ${opts.noButton ? '' : `<div class="item-card__foot"><button class="btn btn--light btn--block btn--sm" type="button" data-open="${m.id}">Ver detalles ${icon('angle-right')}</button></div>`}
      </article>`;
  }

  Object.assign(R.ui, { card, media, badge });
})();

/* ==========================================================
   ReNova · Publicar (asistente de 3 pasos + vista previa en vivo)
   Dueño: Colaborador 4 (Publicar + datos)
   ========================================================== */
(function () {
  const R = window.ReNova;
  const { $, $$, icon, card } = R.ui;
  const data = { titulo: '', categoria: '', estado: '', descripcion: '', fotos: [], modalidad: '', precio: '', busca: '', autor: '', carrera: '' };
  let step = 1;

  /* ---------- Opciones ---------- */
  const opt = (name, value, inner, center = false) =>
    `<label class="option"><input type="radio" name="${name}" value="${value}"><span class="option__box${center ? ' option__box--center' : ''}">${inner}</span></label>`;

  $('#cat-opts').innerHTML = Object.entries(R.CATEGORIAS).map(([k, v]) => opt('categoria', k, `${R.catImg(k, '', '')}<strong>${v}</strong>`, true)).join('');

  const EST = { nuevo: 'Sin usar', 'como-nuevo': 'Casi sin uso', bueno: 'Uso normal, todo funciona', detalles: 'Tiene marcas, pero sirve' };
  $('#estado-opts').innerHTML = Object.entries(R.ESTADOS).map(([k, v]) => opt('estado', k, `<strong>${v}</strong><small>${EST[k]}</small>`)).join('');

  const MOD = {
    donacion: ['Regalarlo', 'Gratis para quien lo necesite', 'var(--don-50)', 'var(--don)'],
    intercambio: ['Intercambiarlo', 'Por algo que te sirva', 'var(--int-50)', 'var(--int)'],
    venta: ['Venderlo', 'A un precio justo', 'var(--ven-50)', 'var(--ven)'],
  };
  $('#mod-opts').innerHTML = Object.entries(MOD).map(([k, [t, d, bg, fg]]) =>
    opt('modalidad', k, `<span class="option__ico" style="background:${bg};color:${fg}">${icon(R.MOD_ICON[k])}</span><strong>${t}</strong><small>${d}</small>`)).join('');

  /* ---------- Vista previa ---------- */
  const TIPS = {
    1: 'Un nombre claro ayuda: “Calculadora Casio fx-991” se encuentra más fácil que “calculadora”.',
    2: 'Ser honesto con el estado genera confianza. Una foto con luz natural ayuda mucho.',
    3: 'Si lo vendés, un material usado suele moverse rápido a menos de la mitad de su precio nuevo.',
  };
  function preview(bump) {
    $('#preview').innerHTML = card({
      id: 'preview', titulo: data.titulo || 'Nombre de tu material', categoria: data.categoria || 'otros',
      estado: data.estado || 'bueno', modalidad: data.modalidad || 'donacion', precio: +data.precio || 0,
      autor: data.autor || 'Tu nombre', fecha: new Date().toISOString(), fotos: data.fotos,
    }, 0, { noButton: true });
    if (bump) $('#preview .item-card').classList.add('is-bump');
    $('#tip').innerHTML = `${icon('bulb')}<span>${TIPS[Math.min(step, 3)]}</span>`;
  }

  /* ---------- Entradas ---------- */
  const form = $('#wizard');
  form.addEventListener('input', (e) => {
    const el = e.target;
    if (el.type === 'radio') {
      data[el.name] = el.value;
      clearError(el);
      if (el.name === 'modalidad') toggleCond();
      preview(true);
      return;
    }
    if (el.id in data && el.id !== 'fotos') { data[el.id] = el.value; clearError(el); preview(false); }
    if (el.id === 'titulo') $('#titulo-count').textContent = `${el.value.length}/80`;
    if (el.id === 'descripcion') $('#desc-count').textContent = `${el.value.length}/400`;
  });
  function toggleCond() {
    $('#precio-f').classList.toggle('is-visible', data.modalidad === 'venta');
    $('#busca-f').classList.toggle('is-visible', data.modalidad === 'intercambio');
    if (data.modalidad === 'venta') {
      const ref = R.FACTORES.valor[data.categoria] || 400;
      $('#precio-hint').textContent = `Sugerido: hasta C$ ${Math.round((ref * 0.5) / 10) * 10}`;
    }
  }

  /* ---------- Fotos ---------- */
  const drop = $('#drop');
  let loadingPhotos = false;
  async function addFiles(files) {
    if (loadingPhotos) return;
    const imgs = [...files].filter((f) => f.type.startsWith('image/')).slice(0, 4 - data.fotos.length);
    if (!imgs.length) {
      R.ui.toast(data.fotos.length >= 4 ? 'Podés subir hasta 4 fotos.' : 'Elegí un archivo de imagen.', 'info');
      return;
    }
    loadingPhotos = true;
    for (const f of imgs) {
      try { data.fotos.push(await R.ui.compressImage(f)); }
      catch (error) { R.ui.toast('No pudimos abrir una de las fotos.', 'exclamation'); }
    }
    loadingPhotos = false;
    if (data.fotos.length) clearError($('#fotos'));
    renderThumbs();
    preview(true);
  }
  function renderThumbs() {
    $('#thumbs').innerHTML = data.fotos.map((src, i) => `<div class="thumb"><img src="${src}" alt="Foto ${i + 1}"><button type="button" data-rm="${i}" aria-label="Quitar foto ${i + 1}">${icon('cross')}</button></div>`).join('');
  }
  $('#fotos').addEventListener('change', (e) => { addFiles(e.target.files); e.target.value = ''; });
  ['dragenter', 'dragover'].forEach((ev) => drop.addEventListener(ev, (e) => { e.preventDefault(); drop.classList.add('is-over'); }));
  ['dragleave', 'drop'].forEach((ev) => drop.addEventListener(ev, (e) => { e.preventDefault(); drop.classList.remove('is-over'); }));
  drop.addEventListener('drop', (e) => addFiles(e.dataTransfer.files));
  $('#thumbs').addEventListener('click', (e) => { const b = e.target.closest('[data-rm]'); if (!b) return; data.fotos.splice(+b.dataset.rm, 1); renderThumbs(); preview(true); });

  /* ---------- Validación ---------- */
  const fieldOf = (el) => el.closest('.field');
  function setError(el) { const f = fieldOf(el); f.classList.remove('is-invalid'); void f.offsetWidth; f.classList.add('is-invalid'); }
  function clearError(el) { const f = fieldOf(el); f && f.classList.remove('is-invalid'); }
  function validate(n) {
    const bad = [];
    if (n === 1) { if (data.titulo.trim().length < 4) bad.push($('#titulo')); if (!data.categoria) bad.push($('#cat-opts input')); }
    if (n === 2) {
      if (!data.estado) bad.push($('#estado-opts input'));
      if (data.descripcion.trim().length < 15) bad.push($('#descripcion'));
      if (!data.fotos.length) bad.push($('#fotos'));
    }
    if (n === 3) {
      if (!data.modalidad) bad.push($('#mod-opts input'));
      if (data.modalidad === 'venta' && !(+data.precio > 0)) bad.push($('#precio'));
      if (data.modalidad === 'intercambio' && data.busca.trim().length < 3) bad.push($('#busca'));
      if (data.autor.trim().length < 2) bad.push($('#autor'));
      if (data.carrera.trim().length < 2) bad.push($('#carrera'));
    }
    bad.forEach(setError);
    if (bad.length) { bad[0].focus(); bad[0].closest('.field').scrollIntoView({ block: 'center', behavior: R.motion.reduced ? 'auto' : 'smooth' }); }
    return !bad.length;
  }

  /* ---------- Pasos ---------- */
  function go(n) {
    step = n === 'done' ? 4 : n;
    $$('.wstep').forEach((s) => s.classList.toggle('is-active', s.dataset.step === String(n)));
    $$('.progress li').forEach((li) => { const p = +li.dataset.p; li.classList.toggle('is-current', p === step); li.classList.toggle('is-done', p < step); });
    $('#back').style.visibility = step === 1 ? 'hidden' : 'visible';
    $('#next').innerHTML = step === 3 ? `${icon('check')} Publicar ahora` : `Siguiente ${icon('angle-right')}`;
    form.classList.toggle('is-finished', n === 'done');
    preview(false);
  }
  $('#next').addEventListener('click', () => {
    if (loadingPhotos) { R.ui.toast('Esperá a que se carguen las fotos.', 'info'); return; }
    if (!validate(step)) return;
    if (step < 3) { go(step + 1); form.scrollIntoView({ block: 'start', behavior: R.motion.reduced ? 'auto' : 'smooth' }); return; }
    publish();
  });
  $('#back').addEventListener('click', () => step > 1 && go(step - 1));
  form.addEventListener('submit', (e) => e.preventDefault());
  form.addEventListener('keydown', (e) => { if (e.key === 'Enter' && e.target.tagName === 'INPUT') { e.preventDefault(); $('#next').click(); } });

  async function publish() {
    const next = $('#next');
    next.disabled = true;
    const { item, ok } = await R.store.addMaterial({
      titulo: data.titulo.trim(), categoria: data.categoria, estado: data.estado, descripcion: data.descripcion.trim(),
      fotos: data.fotos, modalidad: data.modalidad, precio: data.modalidad === 'venta' ? +data.precio : 0,
      busca: data.modalidad === 'intercambio' ? data.busca.trim() : '', autor: data.autor.trim(), carrera: data.carrera.trim(),
    });
    next.disabled = false;
    if (!ok) { R.ui.toast('No se pudo guardar la publicación. Revisá el espacio del navegador o probá con menos fotos.', 'exclamation'); return; }
    R.ui.confetti($('#next'));
    $('#see-it').onclick = () => R.ui.handoff.set('open', item.id);
    go('done');
    $('.wdone').focus({ preventScroll: true });
  }
  $('#again').addEventListener('click', () => {
    Object.assign(data, { titulo: '', categoria: '', estado: '', descripcion: '', fotos: [], modalidad: '', precio: '', busca: '' });
    const keep = { autor: $('#autor').value, carrera: $('#carrera').value };
    form.reset(); $('#autor').value = keep.autor; $('#carrera').value = keep.carrera;
    renderThumbs(); toggleCond();
    $('#titulo-count').textContent = '0/80'; $('#desc-count').textContent = '0/400';
    go(1); $('#titulo').focus();
  });

  go(1);
  R.motion.scan(document);
})();

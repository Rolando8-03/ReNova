/* ==========================================================
   ReNova · Aprende (5R, guías, quiz y calculadora)
   Dueño: Colaborador 6 (Aprende)
   ========================================================== */
(function () {
  const R = window.ReNova;
  const { $, $$, icon, fmt } = R.ui;

  /* ---------- Las 5R (todo visible, sin trucos para leerlo) ---------- */
  const ERRES = [
    ['Rechazar', 'cross-circle', '#B42318', '#FEECEB', 'Decí que no a lo que no vas a usar.', 'No aceptar útiles promocionales que terminarán en la basura.'],
    ['Reducir', 'minus-circle', '#B8460D', '#FFEDDF', 'Comprá solo lo necesario y que dure.', 'Un cuaderno grande para varias materias en vez de cinco a medio usar.'],
    ['Reutilizar', 'refresh', '#1F7A4D', '#E6F4EC', 'Dale otro uso o pasáselo a alguien.', 'Donar tu libro de Cálculo al terminar el curso.'],
    ['Reparar', 'tools', '#3157C8', '#E8EEFF', 'Arreglá antes de reemplazar.', 'Coser la correa de la mochila o cambiar las pilas de la calculadora.'],
    ['Reciclar', 'recycle', '#5E6E66', '#EEF1EA', 'Cuando ya no sirve, separalo bien.', 'Papel limpio y seco al contenedor; espirales y grapas aparte.'],
  ];
  $('#erres-grid').innerHTML = ERRES.map(([t, ic, c, c50, d, ex], i) => `
    <article class="r-card" style="--c:${c};--c-50:${c50}" data-reveal>
      <div class="r-card__top"><span class="r-card__n">${i + 1}</span><span class="r-card__ico">${icon(ic)}</span></div>
      <h3>${t}</h3><p>${d}</p><p class="ex"><strong>Ejemplo:</strong> ${ex}</p>
    </article>`).join('');

  /* ---------- Guías por material ---------- */
  const GUIAS = [
    ['libros', 'Libros', ['Forralos al inicio del curso para que lleguen bien a la siguiente persona.', 'Anotá con lápiz en vez de resaltador: se puede borrar antes de donar.', 'Guardalos en un lugar seco: la humedad genera hongos y deforma las hojas.', 'Publicalo apenas termine el curso; la edición vigente encuentra dueño rápido.']],
    ['cuadernos', 'Cuadernos y papel', ['Arrancá las hojas usadas y usá el resto como libreta de apuntes.', 'Usá las dos caras de las hojas para borradores.', 'Para reciclar: papel limpio y seco. El papel con grasa o comida generalmente no se recicla.', 'Quitá espirales, grapas y tapas plásticas antes de llevarlo al contenedor.']],
    ['calculadoras', 'Calculadoras y electrónicos', ['Cambiar las pilas o limpiar los contactos resuelve muchas fallas.', 'Las pilas no van a la basura común: llevalas a un punto de acopio de residuos especiales.', 'Los aparatos electrónicos tienen metales que se recuperan si se entregan a un gestor autorizado.', 'Si funciona, a alguien le puede servir varios años más: publicala.']],
    ['mochilas', 'Mochilas', ['Un cierre trabado suele arreglarse frotándole un poco de grafito de lápiz.', 'Las correas y costuras se refuerzan en cualquier taller por poco dinero.', 'Lavala a mano y secala a la sombra para que dure más.', 'Si ya no sirve como mochila, la tela puede ser un estuche o una bolsa.']],
    ['utiles', 'Útiles escolares', ['Preferí lapiceros y marcadores recargables.', 'Al final del semestre, juntá con tus compañeros lo que sobró y donalo junto.', 'Escuadras, compases y reglas casi no se gastan: son ideales para intercambiar.', 'Antes de comprar, revisá en Buscar: quizá alguien ya lo tiene.']],
  ];
  $('#accordion').innerHTML = GUIAS.map(([k, t, tips], i) => `
    <div class="acc${i === 0 ? ' is-open' : ''}" data-reveal style="--i:${i}">
      <button class="acc__btn" type="button" aria-expanded="${i === 0}" aria-controls="g-${k}" id="gb-${k}">${R.catImg(k, '', '')}${t}<span class="acc__plus">${icon('angle-small-down')}</span></button>
      <div class="acc__panel" id="g-${k}" role="region" aria-labelledby="gb-${k}"><div><ul>${tips.map((x) => `<li>${icon('check')}<span>${x}</span></li>`).join('')}</ul></div></div>
    </div>`).join('');
  $('#accordion').addEventListener('click', (e) => {
    const b = e.target.closest('.acc__btn');
    if (!b) return;
    const acc = b.parentElement, open = !acc.classList.contains('is-open');
    $$('.acc').forEach((a) => { a.classList.remove('is-open'); $('.acc__btn', a).setAttribute('aria-expanded', 'false'); });
    acc.classList.toggle('is-open', open);
    b.setAttribute('aria-expanded', open);
  });

  /* ---------- Quiz ---------- */
  const QUIZ = [
    ['Terminaste el curso y tu libro está bien. ¿Qué conviene hacer primero?', ['Llevarlo a reciclar', 'Donarlo o intercambiarlo', 'Guardarlo por si acaso', 'Botarlo'], 1, 'Reutilizar mantiene el libro completo en uso. Reciclar también ayuda, pero gasta energía y procesos.'],
    ['Las pilas gastadas de tu calculadora van…', ['A la basura común', 'Al contenedor de papel', 'A un punto de acopio de residuos especiales', 'A cualquier lado'], 2, 'Las pilas tienen sustancias que contaminan el suelo y el agua; necesitan un manejo especial.'],
    ['A tu cuaderno le quedan 30 hojas en blanco. ¿Qué hacés?', ['Lo reciclo completo', 'Separo las usadas y reutilizo las libres', 'Lo boto', 'Lo guardo sin usar'], 1, 'Esas hojas sirven como libreta o para borradores. Así se aprovecha todo el papel.'],
    ['¿Cuál de estos papeles generalmente NO se recicla?', ['Hojas de cuaderno limpias', 'Cartón seco', 'Periódico', 'Servilletas con grasa'], 3, 'La grasa y los restos de comida ensucian las fibras y dificultan reciclar el papel.'],
    ['¿Qué es consumo responsable?', ['Comprar siempre lo más barato', 'Comprar lo necesario pensando en cuánto dura y su impacto', 'No comprar nunca nada', 'Estrenar útiles cada semestre'], 1, 'Es elegir con conciencia: lo que de verdad necesitás, que dure y que tenga menos impacto.'],
  ];
  let qi = 0, score = 0;
  const body = $('#quiz-body');
  function drawQ() {
    $('#quiz-bar').style.width = (qi / QUIZ.length) * 100 + '%';
    if (qi >= QUIZ.length) {
      const msg = score === 5 ? '¡Perfecto! Ya sabés cómo darle segunda vida a tus cosas.' : score >= 3 ? '¡Muy bien! Repasá las guías para llegar a 5.' : 'Buen intento. Leé las guías de arriba y probá de nuevo.';
      body.innerHTML = `<p class="muted">Tu resultado</p><p class="quiz__score">${score}<small> de 5</small></p><p class="quiz__q">${msg}</p><div><button class="btn" type="button" id="q-retry">${icon('refresh')} Intentar de nuevo</button></div>`;
      $('#q-retry').addEventListener('click', () => { qi = 0; score = 0; drawQ(); });
      if (score >= 4) R.ui.confetti($('.quiz__score'));
      return;
    }
    const [q, opts] = QUIZ[qi];
    body.innerHTML = `<p class="muted">Pregunta ${qi + 1} de ${QUIZ.length}</p><p class="quiz__q">${q}</p>
      <div class="quiz__opts">${opts.map((o, i) => `<button class="qopt" type="button" data-i="${i}"><span class="qopt__k">${'ABCD'[i]}</span>${o}</button>`).join('')}</div>`;
  }
  body.addEventListener('click', (e) => {
    const b = e.target.closest('.qopt');
    if (!b || b.disabled) return;
    const [, , ok, why] = QUIZ[qi], pick = +b.dataset.i;
    $$('.qopt', body).forEach((o) => (o.disabled = true));
    $$('.qopt', body)[ok].classList.add('is-right');
    if (pick === ok) score++; else b.classList.add('is-wrong');
    body.insertAdjacentHTML('beforeend', `<div class="quiz__fb ${pick === ok ? 'ok' : 'no'}">${icon(pick === ok ? 'check' : 'info')}<span><strong>${pick === ok ? '¡Correcto!' : 'Casi.'}</strong> ${why}</span></div>
      <div><button class="btn" type="button" id="q-next">${qi === QUIZ.length - 1 ? 'Ver mi resultado' : 'Siguiente pregunta'} ${icon('angle-right')}</button></div>`);
    $('#q-next').focus({ preventScroll: true });
    $('#q-next').addEventListener('click', () => { qi++; drawQ(); });
  });
  drawQ();

  /* ---------- Calculadora ---------- */
  const CALC = [['libros', 'Libros', 8], ['cuadernos', 'Cuadernos', 15], ['calculadoras', 'Calculadoras', 4], ['mochilas', 'Mochilas', 4], ['utiles', 'Útiles', 20]];
  const vals = { libros: 2, cuadernos: 3, calculadoras: 0, mochilas: 1, utiles: 2 };
  $('#calc-in').innerHTML = CALC.map(([k, l, max]) => `
    <div class="slider">${R.catImg(k, '', '')}<label for="s-${k}">${l}<input type="range" id="s-${k}" min="0" max="${max}" value="${vals[k]}" data-k="${k}"></label><output for="s-${k}" id="o-${k}">${vals[k]}</output></div>`).join('');
  const shown = { kg: 0, co2: 0, money: 0 };
  function tween(key, el, to, f) {
    const from = shown[key], t0 = performance.now(); shown[key] = to;
    if (R.motion.reduced) { el.textContent = f(to); return; }
    (function tick(t) { const p = Math.min(1, (t - t0) / 450), e = 1 - Math.pow(1 - p, 3); el.textContent = f(from + (to - from) * e); if (p < 1) requestAnimationFrame(tick); })(t0);
  }
  function calc() {
    const F = R.FACTORES; let kg = 0, money = 0, items = 0;
    Object.entries(vals).forEach(([k, n]) => { kg += n * F.kg[k]; money += n * F.valor[k]; items += n; });
    const dec = (v) => v.toFixed(1).replace('.', ',');
    tween('kg', $('#c-kg'), kg, dec);
    tween('co2', $('#c-co2'), kg * F.co2PorKg, dec);
    tween('money', $('#c-money'), money, (v) => fmt.money(Math.round(v / 10) * 10));
    $('#c-items').textContent = items;
  }
  const fill = (i) => i.style.setProperty('--fill', (i.value / i.max) * 100 + '%');
  $('#calc-in').addEventListener('input', (e) => {
    const k = e.target.dataset.k; if (!k) return;
    vals[k] = +e.target.value; $('#o-' + k).textContent = e.target.value; fill(e.target); calc();
  });
  $$('#calc-in input').forEach(fill);
  calc();

  R.motion.scan(document);
})();

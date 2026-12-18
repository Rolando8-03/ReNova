/* ==========================================================
   ReNova · Encabezado, barra inferior y pie de página compartidos
   Dueño: Colaborador 1 (Fundaciones)
   Uso en cada página: <div data-component="header"></div> y <div data-component="footer"></div>
   ========================================================== */
(function () {
  const R = window.ReNova;
  const { $, $$, icon } = R.ui;
  const page = document.body.dataset.page;
  const cur = (k) => (k === page ? ' aria-current="page"' : '');

  /* Mismo orden y mismos nombres en el menú de escritorio y en la barra del celular */
  const NAV = [
    ['inicio', 'index.html', 'Inicio', 'home'],
    ['explorar', 'explorar.html', 'Buscar', 'search'],
    ['solicitudes', 'solicitudes.html', 'Pedidos', 'megaphone'],
    ['aprende', 'aprende.html', 'Aprende', 'leaf'],
    ['impacto', 'impacto.html', 'Impacto', 'chart-histogram'],
  ];

  const logo = `<a class="logo" href="index.html" aria-label="ReNova, ir al inicio"><span class="logo__mark">${icon('recycle')}</span><span>Re<b>Nova</b></span></a>`;

  const header = `
    <a class="skip-link" href="#main">Saltar al contenido</a>
    <header class="site-header" id="site-header">
      <div class="container site-header__inner">
        ${logo}
        <nav class="nav" aria-label="Menú principal">
          <ul class="nav__list">
            ${NAV.map(([k, href, label, ic]) => `<li><a class="nav__link" href="${href}"${cur(k)}>${icon(ic)} ${label}</a></li>`).join('')}
          </ul>
        </nav>
        <a class="btn header-cta" href="publicar.html"${cur('publicar')}>${icon('plus')} Publicar material</a>
        <a class="btn btn--ghost btn--sm header-activity" href="actividad.html"${cur('actividad')} aria-label="Mi actividad">${icon('user')}<span class="header-activity__label">Mi actividad</span></a>
        <a class="btn btn--ghost btn--sm header-impact" href="impacto.html" aria-label="Ver el impacto">${icon('chart-histogram')}</a>
      </div>
    </header>
    <nav class="tabbar" aria-label="Menú del celular">
      <a href="index.html"${cur('inicio')}>${icon('home')}<span>Inicio</span></a>
      <a href="explorar.html"${cur('explorar')}>${icon('search')}<span>Buscar</span></a>
      <a class="tabbar__main" href="publicar.html"${cur('publicar')}>${icon('plus')}<span>Publicar</span></a>
      <a href="solicitudes.html"${cur('solicitudes')}>${icon('megaphone')}<span>Pedidos</span></a>
      <a href="aprende.html"${cur('aprende')}>${icon('leaf')}<span>Aprende</span></a>
    </nav>`;

  const team = ['Rolando Mayorga', 'Aris Gavarrete', 'Patricia Oquist', 'Jarold Montealto', 'Dylan Mora', 'Hendrix Aguirre'];
  const footer = `
    <footer class="site-footer">
      <div class="container">
        <div class="site-footer__grid">
          <div>
            ${logo}
            <p>Doná, intercambiá o vendé los materiales de estudio que ya no usás. Lo que a vos te sobra, a otra persona le sirve.</p>
          </div>
          <div>
            <h4>Páginas</h4>
            <ul>
              <li><a href="explorar.html">Buscar materiales</a></li>
              <li><a href="publicar.html">Publicar un material</a></li>
              <li><a href="solicitudes.html">Pedir algo que necesito</a></li>
              <li><a href="aprende.html">Aprender sobre reutilización</a></li>
              <li><a href="impacto.html">Ver el impacto</a></li>
              <li><a href="actividad.html">Mi actividad</a></li>
            </ul>
          </div>
          <div>
            <h4>Equipo G5</h4>
            <ul>${team.map((n) => `<li>${n}</li>`).join('')}</ul>
          </div>
        </div>
        <div class="site-footer__credits">
          <span>Educación Ambiental · Ingeniería de Sistemas · Universidad Americana · 2026</span>
          <span>${R.CREDITS.map((c) => `<a href="${c.href}" target="_blank" rel="noopener">${c.text}</a>`).join(' · ')} — Flaticon</span>
        </div>
      </div>
    </footer>`;

  const h = $('[data-component="header"]');
  if (h) h.outerHTML = header;
  const favicon = $('link[rel="icon"]');
  if (favicon) favicon.href = R.IMG.libros;
  const f = $('[data-component="footer"]');
  if (f) f.outerHTML = footer;

  /* Iconos y fotos de categoría declarativos en el HTML */
  /* <span data-icon="x"></span> se reemplaza; si el span tiene clase (una caja de color), el icono va adentro */
  $$('[data-icon]').forEach((el) => {
    if (el.className) { el.innerHTML = icon(el.dataset.icon); el.removeAttribute('data-icon'); }
    else el.outerHTML = icon(el.dataset.icon);
  });
  $$('[data-cat-img]').forEach((el) => (el.outerHTML = R.catImg(el.dataset.catImg, el.className || 'cat', el.getAttribute('alt') || '')));

  /* Sombra del encabezado al bajar */
  const hd = $('#site-header');
  const onScroll = () => hd && hd.classList.toggle('is-scrolled', scrollY > 8);
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();

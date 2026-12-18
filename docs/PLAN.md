# ReNova — Plan de trabajo del equipo G5

Proyecto de Educación Ambiental · Ingeniería de Sistemas · Universidad Americana
Stack: HTML, CSS y JavaScript puros (sin frameworks ni build). Datos en `localStorage`. Imágenes e iconos de Flaticon.

## 1. Reparto

Cada archivo tiene **un solo dueño**. Así nadie edita el mismo archivo a la vez y los merges no chocan.

| # | Integrante | Área | Archivos | Líneas | Además |
|---|---|---|---|---|---|
| C1 | Rolando Mayorga | Fundaciones | `css/tokens.css`, `css/base.css`, `css/animations.css`, `css/components.css`, `css/components/buttons.css`, `header.css`, `footer.css`, `js/core/dom.js`, `js/core/components.js`, `js/core/motion.js`, `vendor/uicons/` | 460 | Crea el repo, integra `develop → main` y publica en GitHub Pages |
| C2 | Aris Gavarrete | Inicio + Impacto | `index.html`, `impacto.html`, `css/pages/home.css`, `css/pages/impacto.css`, `js/pages/home.js`, `js/pages/impacto.js` | 473 | — |
| C3 | Patricia Oquist | Buscar (catálogo) | `explorar.html`, `css/pages/explorar.css`, `css/components/cards.css`, `js/core/card.js`, `js/pages/explorar.js` | 482 | — |
| C4 | Jarold Montealto | Publicar + guardado de datos | `publicar.html`, `css/pages/publicar.css`, `js/core/store.js`, `js/core/media.js`, `js/pages/publicar.js` | 481 | — |
| C5 | Dylan Mora | Pedidos + ventanas y formularios | `solicitudes.html`, `css/pages/solicitudes.css`, `css/components/modal.css`, `css/components/forms.css`, `js/core/feedback.js`, `js/pages/solicitudes.js` | 452 | — |
| C6 | Hendrix Aguirre | Aprende + contenido | `aprende.html`, `css/pages/aprende.css`, `css/components/steps.css`, `js/data/images.js`, `js/data/seed.js`, `js/pages/aprende.js`, `assets/img/`, `CREDITOS.md` | 411 | Elige las imágenes de Flaticon y hace la revisión final de accesibilidad |

Cada persona hace **10 commits** (meta del plan original).

## 2. Estructura original prevista del proyecto

```
renova/
├── index.html               Inicio                        (C2)
├── explorar.html            Buscar materiales             (C3)
├── publicar.html            Publicar un material          (C4)
├── solicitudes.html         Pedidos                       (C5)
├── aprende.html             Educación ambiental           (C6)
├── impacto.html             Tablero de impacto            (C2)
├── README.md                                              (C1)
├── CREDITOS.md              Atribución de Flaticon        (C6)
├── docs/PLAN.md             Este documento                (C1)
├── assets/img/categorias/   6 imágenes de Flaticon (.webp) (C6)
├── vendor/uicons/           UIcons de Flaticon (css+woff2) (C1)
├── css/
│   ├── tokens.css           Colores, tipografía, espacios (C1)
│   ├── base.css             Reset, layout, accesibilidad  (C1)
│   ├── animations.css       Animaciones de entrada        (C1)
│   ├── components.css       Índice con @import            (C1)
│   ├── components/
│   │   ├── buttons.css (C1)  header.css (C1)  footer.css (C1)
│   │   ├── cards.css   (C3)  modal.css  (C5)  forms.css  (C5)
│   │   └── steps.css   (C6)
│   └── pages/
│       ├── home.css (C2)  impacto.css (C2)  explorar.css (C3)
│       └── publicar.css (C4)  solicitudes.css (C5)  aprende.css (C6)
└── js/
    ├── data/
    │   ├── seed.js          Categorías y datos demo       (C6)
    │   └── images.js        Rutas de imágenes y créditos  (C6)
    ├── core/
    │   ├── dom.js           $, $$, esc, icon, fmt         (C1)
    │   ├── card.js          Tarjeta de material           (C3)
    │   ├── feedback.js      Modal, avisos, confeti        (C5)
    │   ├── media.js         Compresión de fotos           (C4)
    │   ├── store.js         Guardado y estadísticas       (C4)
    │   ├── components.js    Encabezado, barra y pie       (C1)
    │   └── motion.js        Animaciones al hacer scroll   (C1)
    └── pages/
        ├── home.js (C2)  impacto.js (C2)  explorar.js (C3)
        └── publicar.js (C4)  solicitudes.js (C5)  aprende.js (C6)
```

**Orden de los scripts** (igual en todas las páginas, al final del `<body>`):
`seed.js → images.js → dom.js → card.js → feedback.js → media.js → store.js → components.js → motion.js → pages/<página>.js`

Todo cuelga de un único objeto global `window.ReNova` (`R.ui`, `R.store`, `R.motion`…). Por eso el sitio funciona con doble clic sobre el HTML, sin servidor.

## 3. Reglas de diseño (para que el sitio sea fácil de usar)

1. Cada botón dice exactamente qué pasa: “Lo quiero (gratis)”, “Yo lo tengo”, “Publicar ahora”.
2. Los colores de modalidad siempre van con icono y texto, nunca solos.
3. Nada importante se esconde detrás de un hover o de una tarjeta que hay que girar.
4. Los formularios tienen etiqueta visible, ayuda debajo y errores en lenguaje simple.
5. En el celular la barra inferior tiene las mismas secciones que el menú de escritorio.
6. Las animaciones solo acompañan: aparecer, reacomodar, confirmar. Se apagan con “reducir movimiento”.
7. Toda imagen o icono de Flaticon lleva su crédito (pie de página + `CREDITOS.md`).

## 4. Reglas de Git

- Ramas: `main` (lo publicado), `develop` (integración) y una por persona: `feature/fundaciones`, `feature/inicio-impacto`, `feature/buscar`, `feature/publicar-datos`, `feature/pedidos`, `feature/aprende`.
- Formato de commit: `tipo(alcance): descripción en minúscula`. Tipos: `feat`, `fix`, `style`, `docs`, `chore`, `test`, `refactor`.
- Un commit = un cambio con sentido. `git add` solo de **tus** archivos, nunca `git add .`.
- Pull Request a `develop` con al menos 1 revisión de otra persona. C1 integra `develop → main`.

```bash
git clone https://github.com/Rolando8-03/ReNova.git && cd renova
git checkout develop
git checkout -b feature/<tu-area>
# ...trabajás...
git add css/pages/explorar.css js/pages/explorar.js
git commit -m "feat(buscar): filtros por modalidad, categoría y estado"
git push -u origin feature/<tu-area>
```

## 5. Paso a paso (10 días hábiles)

| Fase | Días | Qué pasa | Quién |
|---|---|---|---|
| 0 · Preparación | 1 | Repo, ramas, estructura, tokens, base y UIcons. README y reglas. | C1 (todos clonan y crean su rama) |
| 1 · Piezas compartidas | 2–3 | `dom.js`, encabezado, barra y botones (C1); `card.js` y `cards.css` (C3); `store.js` (C4); `feedback.js`, modal y formularios (C5); `seed.js`, `images.js` y las imágenes de Flaticon (C6); maquetado de `index.html` (C2). Merge a `develop` al cierre del día 3. | Todos |
| 2 · Páginas | 4–8 | Cada quien termina su página sobre `develop`. | Todos |
| 3 · Integración | 9 | Merge de las 6 ramas y prueba cruzada: cada persona prueba la página de otra en celular y en computadora. | C1 coordina |
| 4 · Pulido y entrega | 10 | Revisión de accesibilidad (C6), correcciones, GitHub Pages y etiqueta `v1.0.0` (C1). | C1, C6 |

## 6. Commits por integrante (en orden)

### C1 · Rolando Mayorga — `feature/fundaciones`
1. `chore: inicializar repositorio con estructura, .gitignore y .editorconfig`
2. `docs: agregar README y plan de trabajo del equipo`
3. `feat(estilos): tokens de diseño (colores por modalidad, tipografía, espacios y sombras)`
4. `feat(estilos): base con reset, layout, foco visible y transiciones entre páginas`
5. `chore(iconos): integrar UIcons de Flaticon (solo los iconos usados)`
6. `feat(core): utilidades de DOM, formato de moneda y fechas, y helper de iconos`
7. `feat(componentes): botones con estados claros y enlaces con flecha`
8. `feat(componentes): encabezado, barra inferior para celular y pie con créditos`
9. `feat(core): animaciones de entrada, contadores y barras que crecen`
10. `chore(release): integrar develop en main y publicar v1.0.0 en GitHub Pages`

### C2 · Aris Gavarrete — `feature/inicio-impacto`
1. `feat(inicio): maquetar la página con secciones semánticas`
2. `feat(inicio): portada con buscador y búsquedas populares`
3. `feat(inicio): ilustración con imágenes de categorías y contador de segundas vidas`
4. `feat(inicio): tres caminos (buscar, publicar, pedir)`
5. `feat(inicio): categorías con cantidad disponible y recién publicados`
6. `feat(inicio): sección "así funciona", banda de impacto y acceso a Aprende`
7. `feat(impacto): meta del semestre con barra de progreso y tarjetas de cifras`
8. `feat(impacto): gráficas por modalidad, por mes y por categoría`
9. `feat(impacto): actividad reciente, aporte del usuario y restaurar datos`
10. `style(inicio,impacto): ajustes para celular y tablet`

### C3 · Patricia Oquist — `feature/buscar`
1. `feat(componentes): insignias de modalidad, chips y mosaicos de categoría`
2. `feat(componentes): tarjeta de material con imagen, estado, precio y botón "Ver detalles"`
3. `feat(core): renderizar la tarjeta con foto o imagen de categoría`
4. `feat(buscar): maquetar la página con buscador y panel de filtros`
5. `feat(buscar): filtros por modalidad, categoría y estado con conteos`
6. `feat(buscar): chips de filtros activos, quitar filtros y orden`
7. `feat(buscar): animación al reacomodar resultados y estado vacío con salida a Pedidos`
8. `feat(buscar): ventana de detalle con estado, descripción y vendedor`
9. `feat(buscar): pedir un material desde el detalle y marcarlo como reservado`
10. `feat(buscar): recibir búsqueda, categoría o material desde otras páginas`

### C4 · Jarold Montealto — `feature/publicar-datos`
1. `feat(store): guardar en localStorage con respaldo en memoria`
2. `feat(store): operaciones de materiales, pedidos y transacciones`
3. `feat(store): estadísticas para Impacto (totales, meses, categorías, estimaciones)`
4. `feat(core): comprimir fotos a JPEG antes de guardarlas`
5. `feat(publicar): maquetar asistente de 3 pasos con indicador de progreso`
6. `feat(publicar): paso 1 con nombre y tipo de material (imágenes de Flaticon)`
7. `feat(publicar): paso 2 con estado, descripción y fotos (arrastrar o elegir)`
8. `feat(publicar): paso 3 con modalidad, precio sugerido y datos de contacto`
9. `feat(publicar): vista previa en vivo y consejos por paso`
10. `feat(publicar): validación con mensajes claros, publicación y pantalla de éxito`

### C5 · Dylan Mora — `feature/pedidos`
1. `feat(componentes): campos de formulario con ayuda y errores claros`
2. `feat(componentes): opciones grandes tipo tarjeta para elegir`
3. `feat(componentes): ventana modal accesible (foco, Escape, hoja inferior en celular)`
4. `feat(core): avisos (toast) y confeti para confirmar acciones`
5. `feat(pedidos): maquetar la página con cifras y pestañas`
6. `feat(pedidos): tarjeta de pedido con imagen, urgencia y preferencia`
7. `feat(pedidos): filtros por pestaña y categoría con estado vacío`
8. `feat(pedidos): formulario para pedir un material`
9. `feat(pedidos): ofrecer un material con "Yo lo tengo" y contador de ofertas`
10. `feat(pedidos): marcar un pedido como resuelto y registrarlo en Impacto`

### C6 · Hendrix Aguirre — `feature/aprende`
1. `feat(datos): categorías, modalidades, estados y factores de impacto`
2. `feat(datos): datos de demostración de materiales, pedidos e historial`
3. `feat(assets): imágenes de categorías de Flaticon (vector-squad) y CREDITOS.md`
4. `feat(componentes): pasos numerados reutilizables`
5. `feat(aprende): maquetar la página con índice de secciones y vida de un cuaderno`
6. `feat(aprende): tarjetas de las 5R en orden`
7. `feat(aprende): guías por material en acordeón accesible`
8. `feat(aprende): quiz de 5 preguntas con explicación y puntaje`
9. `feat(aprende): calculadora de segunda vida`
10. `test(a11y): revisión de teclado, contraste, lector de pantalla y movimiento reducido`

## 7. Cómo se cumplen los objetivos de la propuesta

| Objetivo específico | Dónde se cumple |
|---|---|
| 1. Publicar materiales con fotos, estado y modalidad | `publicar.html`: asistente de 3 pasos con fotos, estado y modalidad |
| 2. Facilitar donaciones, intercambios y ventas | `explorar.html`: catálogo con filtros y botón para pedir desde el detalle |
| 3. Apartado de solicitudes | `solicitudes.html`: pedidos con ofertas (“Yo lo tengo”) |
| 4. Espacio educativo | `aprende.html`: vida de un cuaderno, 5R, guías y quiz |
| 5. Promover la conciencia ambiental | `aprende.html` (calculadora) e `index.html` (mensajes e impacto) |
| 6. Registrar y dar seguimiento | `impacto.html`: meta, cifras, gráficas y actividad, alimentado por `store.js` |

## 8. Checklist antes de entregar

- [ ] Las 6 páginas cargan sin errores en la consola.
- [ ] Todo se puede usar solo con teclado (Tab, Enter, Escape).
- [ ] Con “reducir movimiento” activado no hay animaciones grandes.
- [ ] Se ve bien a 390 px, 768 px y 1440 px de ancho.
- [ ] Recorrido completo: publicar → aparece en Buscar → pedirlo → coordinar en Mi actividad → confirmar entrega → sube el contador en Impacto.
- [ ] Las cifras de kg, CO₂ y ahorro dicen que son aproximadas.
- [ ] Los créditos de Flaticon aparecen en el pie y en `CREDITOS.md`.

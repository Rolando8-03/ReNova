# ReNova

**Asignatura:** Educación Ambiental · G5

Plataforma estudiantil para **donar, intercambiar o vender materiales académicos** que ya no se usan. También tiene un espacio de educación ambiental y un tablero que mide cuántos materiales tuvieron una segunda vida.

Proyecto de Educación Ambiental (G5) · Ingeniería de Sistemas · Universidad Americana · 2026

**Equipo:** Rolando Mayorga, Aris Gavarrete, Patricia Oquist, Jarold Montealto, Dylan Mora y Hendrix Aguirre.

## Ver el sitio

- **En línea:** en [Settings → Pages](https://github.com/Rolando8-03/ReNova/settings/pages), elegí *Deploy from a branch*, `main` y `/(root)`. Al terminar la publicación, visitá `https://rolando8-03.github.io/ReNova/`.
- **En tu computadora:** abrí `index.html` en el navegador. No necesita instalar nada. Para desarrollar, usá la extensión **Live Server** de VS Code.

GitHub Pages publica la versión estática. Los materiales, pedidos y entregas se guardan en `localStorage` del mismo navegador. En **Mi actividad** podés alternar entre dos perfiles de demostración para recorrer el flujo desde ambos lados. Para un piloto con varios dispositivos se necesita un servicio de cuentas y datos compartidos.

## Qué hace cada página

| Página | Para qué sirve |
|---|---|
| `index.html` · Inicio | Explica qué es ReNova y ofrece tres caminos claros: buscar, publicar o pedir. Tiene buscador, categorías, lo recién publicado y el impacto. |
| `explorar.html` · Buscar | Catálogo con búsqueda y filtros (cómo conseguirlo, categoría, estado). El detalle permite reservar un material disponible del otro perfil. |
| `publicar.html` · Publicar | Asistente de 3 pasos (qué es, cómo está, cómo lo ofrecés), con una foto obligatoria y vista previa en vivo. |
| `solicitudes.html` · Pedidos | Quien necesita algo lo pide. Quien lo tiene toca “Yo lo tengo” y deja una oferta con su modalidad. |
| `actividad.html` · Mi actividad | Revisá las reservas y ofertas, aceptá una propuesta, indicá dónde entregarán el material y confirmá la entrega. Muestra pedidos que coinciden con tus publicaciones. |
| `aprende.html` · Aprende | Vida de un cuaderno, las 5R, guías por material, un quiz y una calculadora de impacto. |
| `impacto.html` · Impacto | Entregas confirmadas, gráficas y actividad reciente. El tablero de demostración se puede abrir desde un control independiente. |

## Diseño

- **Claridad ante todo:** cada botón dice lo que hace, las etiquetas siempre están visibles y los errores se explican en lenguaje simple.
- **Celular:** barra inferior con las mismas secciones que el menú de escritorio y un botón central para publicar.
- **Imágenes de categorías:** pack *Classroom object* de **vector-squad** en Flaticon.
- **Iconos de interfaz:** **UIcons** de Flaticon (variante regular rounded, solo los que se usan).
- **Tipografía:** Bricolage Grotesque (títulos) y Figtree (texto), desde Google Fonts.
- **Animaciones discretas:** las secciones aparecen al hacer scroll, las tarjetas se reacomodan suavemente al filtrar, los números cuentan hacia arriba, las barras de las gráficas crecen y hay confeti al publicar. Todo se apaga si el sistema tiene activado “reducir movimiento”.

## Recorrido de demostración

1. Seleccioná **Participante 1** en **Mi actividad** y publicá un material con foto.
2. Cambiá a **Participante 2**, buscá el material y reservalo con un mensaje. En **Impacto** aún no se suma una entrega.
3. Volvé a **Participante 1** y abrí **Mi actividad**. Registrá un punto de entrega en el campus, por ejemplo la entrada de la biblioteca.
4. Tocá **Confirmar entrega**. La publicación queda como entregada y se registra una operación en **Impacto**.
5. Para probar un pedido, publicalo con un perfil, enviá una oferta desde el otro, aceptala desde **Mis pedidos** y confirmá la entrega.

En **Impacto**, la unidad de conteo es una entrega. El peso y el precio de referencia usan valores ilustrativos del archivo [seed.js](js/data/seed.js). El CO₂ aplica un factor ilustrativo de 2,4 por kg y el ahorro usa 100 % del precio de referencia para donación, 80 % para intercambio y 50 % para venta. Estas estimaciones sirven para demostrar la interfaz. En un piloto, usá el peso medido y registrá el precio de venta antes de calcular ahorro.

## Créditos

Las seis imágenes WebP originales y la fuente WOFF2 se conservan como URL de datos en `js/data/images.js` y `vendor/uicons/uicons-font.css`.

Las imágenes y los iconos son de [Flaticon](https://www.flaticon.com) con licencia gratuita que exige atribución. Los créditos se muestran en el pie de cada página y el detalle está en [`CREDITOS.md`](CREDITOS.md).

## Organización del trabajo

El reparto por integrante, la estructura de carpetas, el paso a paso y los commits están en [`docs/PLAN.md`](docs/PLAN.md).

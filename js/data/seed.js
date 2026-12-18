/* ==========================================================
   ReNova · Datos de demostración
   Dueño: Colaborador 6 (Aprende · contenido y datos de demostración)
   ========================================================== */
(function () {
  const R = (window.ReNova = window.ReNova || {});

  R.CATEGORIAS = {
    libros: 'Libros',
    cuadernos: 'Cuadernos',
    calculadoras: 'Calculadoras',
    mochilas: 'Mochilas',
    utiles: 'Útiles',
    otros: 'Otros',
  };
  R.MODALIDADES = { donacion: 'Donación', intercambio: 'Intercambio', venta: 'Venta' };
  R.ESTADOS = { nuevo: 'Nuevo', 'como-nuevo': 'Como nuevo', bueno: 'Buen estado', detalles: 'Con detalles' };
  R.ESTADO_NIVEL = { nuevo: 4, 'como-nuevo': 3, bueno: 2, detalles: 1 };

  /* Factores aproximados para estimar impacto (ilustrativos) */
  R.FACTORES = {
    kg: { libros: 0.9, cuadernos: 0.35, calculadoras: 0.2, mochilas: 0.7, utiles: 0.15, otros: 0.5 },
    valor: { libros: 900, cuadernos: 120, calculadoras: 750, mochilas: 800, utiles: 150, otros: 400 }, // C$
    co2PorKg: 2.4,
  };

  const d = (daysAgo) => new Date(Date.now() - daysAgo * 864e5).toISOString();

  const materiales = [
    { id: 'm01', titulo: 'Cálculo de una variable — Stewart, 8.ª ed.', categoria: 'libros', modalidad: 'donacion', estado: 'como-nuevo', precio: 0, descripcion: 'Lo usé en Cálculo I. Tiene algunas notas a lápiz en el capítulo 3, nada más. Ideal para primer año de ingeniería.', autor: 'Andrea L.', carrera: 'Ing. Industrial', fecha: d(1), fotos: [], busca: '' },
    { id: 'm02', titulo: 'Calculadora Casio fx-991LA X', categoria: 'calculadoras', modalidad: 'venta', estado: 'bueno', precio: 450, descripcion: 'Funciona perfecto, solo tiene rayones en la tapa. Incluye estuche. Permitida en la mayoría de exámenes.', autor: 'Kevin R.', carrera: 'Ing. de Sistemas', fecha: d(2), fotos: [], busca: '' },
    { id: 'm03', titulo: 'Mochila para laptop 15"', categoria: 'mochilas', modalidad: 'intercambio', estado: 'bueno', precio: 0, descripcion: 'Compartimento acolchado y bolsillo para botella. Busco cambiarla por un libro de Física o una calculadora científica.', autor: 'María José P.', carrera: 'Arquitectura', fecha: d(2), fotos: [], busca: 'Libro de Física o calculadora' },
    { id: 'm04', titulo: 'Pack de 5 cuadernos cuadriculados (sin usar)', categoria: 'cuadernos', modalidad: 'donacion', estado: 'nuevo', precio: 0, descripcion: 'Me sobraron del semestre. 100 hojas cada uno, sellados.', autor: 'Luis F.', carrera: 'Administración', fecha: d(3), fotos: [], busca: '' },
    { id: 'm05', titulo: 'Física Universitaria Vol. 1 — Sears & Zemansky', categoria: 'libros', modalidad: 'venta', estado: 'bueno', precio: 600, descripcion: 'Edición 14. Portada un poco gastada, páginas completas y sin subrayar.', autor: 'Daniela M.', carrera: 'Ing. Civil', fecha: d(4), fotos: [], busca: '' },
    { id: 'm06', titulo: 'Kit de dibujo técnico (escuadras, compás, transportador)', categoria: 'utiles', modalidad: 'intercambio', estado: 'como-nuevo', precio: 0, descripcion: 'Usado un solo semestre. Lo cambio por cuadernos o material de laboratorio.', autor: 'Fernando G.', carrera: 'Arquitectura', fecha: d(5), fotos: [], busca: 'Cuadernos o bata de laboratorio' },
    { id: 'm07', titulo: 'Química General — Chang, 12.ª ed.', categoria: 'libros', modalidad: 'donacion', estado: 'detalles', precio: 0, descripcion: 'Tiene subrayado con resaltador en varias unidades, pero está completo. Que le sirva a alguien más.', autor: 'Sofía A.', carrera: 'Medicina', fecha: d(6), fotos: [], busca: '' },
    { id: 'm08', titulo: 'Calculadora gráfica TI-84 Plus', categoria: 'calculadoras', modalidad: 'venta', estado: 'como-nuevo', precio: 2200, descripcion: 'Con cable USB y baterías nuevas. Excelente para Estadística y Cálculo.', autor: 'Ricardo T.', carrera: 'Economía', fecha: d(7), fotos: [], busca: '' },
    { id: 'm09', titulo: 'Lámpara LED de escritorio', categoria: 'otros', modalidad: 'donacion', estado: 'bueno', precio: 0, descripcion: 'Tres niveles de brillo. Me mudo y no me la puedo llevar.', autor: 'Gabriela S.', carrera: 'Psicología', fecha: d(8), fotos: [], busca: '' },
    { id: 'm10', titulo: 'Diccionario Oxford Inglés–Español', categoria: 'libros', modalidad: 'intercambio', estado: 'bueno', precio: 0, descripcion: 'Edición de bolsillo. Lo cambio por una agenda o cuadernos.', autor: 'Pablo N.', carrera: 'Relaciones Internacionales', fecha: d(9), fotos: [], busca: 'Agenda o cuadernos' },
    { id: 'm11', titulo: 'Estuche con marcadores y lapiceros', categoria: 'utiles', modalidad: 'venta', estado: 'como-nuevo', precio: 180, descripcion: '24 marcadores punta fina y 6 lapiceros de gel. Casi todos sin estrenar.', autor: 'Valeria C.', carrera: 'Diseño Gráfico', fecha: d(10), fotos: [], busca: '' },
    { id: 'm12', titulo: 'Mochila escolar resistente al agua', categoria: 'mochilas', modalidad: 'donacion', estado: 'detalles', precio: 0, descripcion: 'Un cierre lateral está flojo, el resto funciona bien. Buena para colegio o universidad.', autor: 'Óscar H.', carrera: 'Derecho', fecha: d(12), fotos: [], busca: '' },
    { id: 'm13', titulo: 'Cuaderno de dibujo A3 (mitad libre)', categoria: 'cuadernos', modalidad: 'donacion', estado: 'bueno', precio: 0, descripcion: 'Quedan unas 25 hojas en blanco. Arranqué las usadas.', autor: 'Camila V.', carrera: 'Arquitectura', fecha: d(13), fotos: [], busca: '' },
    { id: 'm14', titulo: 'Introducción a la programación con Python', categoria: 'libros', modalidad: 'venta', estado: 'nuevo', precio: 520, descripcion: 'Me lo regalaron repetido. Está nuevo, sin abrir.', autor: 'Hendrix A.', carrera: 'Ing. de Sistemas', fecha: d(14), fotos: [], busca: '' },
  ];

  const solicitudes = [
    { id: 's01', titulo: 'Necesito el libro de Estadística de Triola', categoria: 'libros', modalidad: 'cualquiera', urgencia: 'alta', detalle: 'Para Estadística I. Puede tener notas, no importa.', autor: 'Jorge P.', carrera: 'Economía', fecha: d(0.3), ofertas: 1, resuelta: false },
    { id: 's02', titulo: 'Busco calculadora científica', categoria: 'calculadoras', modalidad: 'donacion', urgencia: 'media', detalle: 'Cualquier modelo que haga funciones trigonométricas. Tengo examen en dos semanas.', autor: 'Ana G.', carrera: 'Ing. Civil', fecha: d(1), ofertas: 2, resuelta: false },
    { id: 's03', titulo: 'Bata de laboratorio talla M', categoria: 'otros', modalidad: 'intercambio', urgencia: 'alta', detalle: 'Puedo dar a cambio un kit de geometría.', autor: 'Carlos M.', carrera: 'Medicina', fecha: d(2), ofertas: 0, resuelta: false },
    { id: 's04', titulo: 'Cuadernos para el nuevo semestre', categoria: 'cuadernos', modalidad: 'donacion', urgencia: 'baja', detalle: 'Aunque sea a medio usar, me sirven las hojas en blanco.', autor: 'Lucía R.', carrera: 'Psicología', fecha: d(3), ofertas: 3, resuelta: false },
    { id: 's05', titulo: 'Mochila que aguante una laptop', categoria: 'mochilas', modalidad: 'venta', urgencia: 'media', detalle: 'Presupuesto de hasta C$ 400.', autor: 'Diego S.', carrera: 'Ing. de Sistemas', fecha: d(4), ofertas: 1, resuelta: false },
    { id: 's06', titulo: 'Juego de escuadras y compás', categoria: 'utiles', modalidad: 'cualquiera', urgencia: 'baja', detalle: 'Para Dibujo Técnico I.', autor: 'Elena T.', carrera: 'Arquitectura', fecha: d(6), ofertas: 0, resuelta: true },
    { id: 's07', titulo: 'Libro de Anatomía (Moore o similar)', categoria: 'libros', modalidad: 'intercambio', urgencia: 'media', detalle: 'Ofrezco a cambio libros de Química y Biología.', autor: 'Mateo F.', carrera: 'Medicina', fecha: d(7), ofertas: 0, resuelta: false },
  ];

  /* Historial determinista para el tablero de Impacto */
  function transacciones() {
    let seed = 20261111;
    const rand = () => ((seed = (seed * 1664525 + 1013904223) % 4294967296) / 4294967296);
    const cats = ['libros', 'libros', 'libros', 'cuadernos', 'cuadernos', 'calculadoras', 'mochilas', 'utiles', 'utiles', 'otros'];
    const tipos = ['donacion', 'donacion', 'donacion', 'intercambio', 'intercambio', 'venta', 'venta'];
    const nombres = {
      libros: ['Libro de Cálculo', 'Libro de Química', 'Diccionario de inglés', 'Libro de Física', 'Libro de Anatomía', 'Libro de Contabilidad'],
      cuadernos: ['Cuaderno cuadriculado', 'Pack de cuadernos', 'Cuaderno de dibujo', 'Libreta de apuntes'],
      calculadoras: ['Calculadora científica', 'Calculadora gráfica'],
      mochilas: ['Mochila para laptop', 'Mochila escolar'],
      utiles: ['Kit de geometría', 'Marcadores', 'Juego de escuadras', 'Estuche de lapiceros'],
      otros: ['Lámpara de escritorio', 'Bata de laboratorio', 'Agenda'],
    };
    const out = [];
    for (let i = 0; i < 128; i++) {
      const daysAgo = Math.floor(Math.pow(rand(), 0.8) * 175) + 1;
      const categoria = cats[Math.floor(rand() * cats.length)];
      out.push({
        id: 't' + i,
        tipo: tipos[Math.floor(rand() * tipos.length)],
        categoria,
        titulo: nombres[categoria][Math.floor(rand() * nombres[categoria].length)],
        fecha: d(daysAgo),
        demo: true,
      });
    }
    return out.sort((a, b) => b.fecha.localeCompare(a.fecha));
  }

  R.seed = { materiales, solicitudes, transacciones };
})();

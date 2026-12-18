/* ReNova · Publicaciones, pedidos y entregas en el navegador */
(function () {
  const R = window.ReNova;
  const NS = 'renova:v1:';
  const LOCAL = 'perfil-1';
  const SAMPLE = 'perfil-2';
  const STATE = 'actividad';
  let memory;
  let active = LOCAL;

  function read(key) {
    try { return JSON.parse(localStorage.getItem(NS + key)); }
    catch (error) { return null; }
  }

  const uid = (prefix) => prefix + Date.now().toString(36) + Math.random().toString(36).slice(2, 9);
  const today = () => new Date().toISOString();

  function initialState() {
    const legacy = read('seeded');
    return {
      materiales: (read('materiales') || R.seed.materiales).map((m) => ({
        ...m, propietario: /^m\d{2}$/.test(m.id) ? SAMPLE : LOCAL,
      })),
      solicitudes: (read('solicitudes') || R.seed.solicitudes).map((s) => {
        const { ofertas, ultimaOferta, ...pedido } = s;
        return {
          ...pedido, propietario: /^s\d{2}$/.test(s.id) ? SAMPLE : LOCAL,
          ofertas: ultimaOferta ? [{ ...ultimaOferta, id: uid('o'), modalidad: s.modalidad === 'cualquiera' ? '' : s.modalidad }] : [],
        };
      }),
      transacciones: [],
      ejemplos: (legacy && read('transacciones') || R.seed.transacciones()).filter((t) => t.demo),
    };
  }

  function save(state) {
    try {
      localStorage.setItem(NS + STATE, JSON.stringify(state));
      memory = state;
      return true;
    } catch (error) {
      return false;
    }
  }

  const current = () => read(STATE) || memory;
  memory = read(STATE) || initialState();

  try { active = sessionStorage.getItem(NS + 'perfil') === SAMPLE ? SAMPLE : LOCAL; }
  catch (error) { /* La selección también funciona mientras esta página está abierta. */ }

  function update(change) {
    const apply = () => {
      const state = JSON.parse(JSON.stringify(current()));
      const result = change(state);
      return result && save(state) ? result : null;
    };
    if (!navigator.locks || location.protocol === 'file:') return apply();
    return navigator.locks.request(NS + STATE, apply).catch(() => null);
  }

  function record(state, item, modalidad, lugar, fecha, solicitante) {
    const entrega = { id: uid('t'), fecha: today(), tipo: modalidad, categoria: item.categoria, titulo: item.titulo, lugar, cita: fecha, solicitante };
    state.transacciones.unshift(entrega);
    return entrega;
  }

  const find = (list, id) => list.find((item) => item.id === id);
  const available = (material) => (material.estadoPublicacion || 'disponible') === 'disponible';
  const owns = (item) => item && item.propietario === active;
  const generic = new Set(['busco', 'necesito', 'libro', 'libros', 'cuaderno', 'cuadernos', 'utiles', 'kit', 'juego', 'material', 'quiero', 'para', 'unas', 'unos', 'algo', 'tengo']);
  const words = (value) => value.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').split(/[^a-z0-9]+/).filter((word) => word.length >= 3 && !generic.has(word));

  const store = {
    perfil: () => active,
    cambiarPerfil(id) {
      active = id === SAMPLE ? SAMPLE : LOCAL;
      try { sessionStorage.setItem(NS + 'perfil', active); }
      catch (error) { /* Almacenamiento de sesión no disponible. */ }
    },
    esPropio: owns,
    disponible: available,

    materiales() { return current().materiales; },
    material(id) { return find(store.materiales(), id); },
    async addMaterial(data) {
      const item = { ...data, id: uid('m'), fecha: today(), estadoPublicacion: 'disponible', propietario: active };
      const result = await update((state) => state.materiales.unshift(item));
      return { item, ok: Boolean(result) };
    },
    reservar(id, contacto) {
      return update((state) => {
        const material = find(state.materiales, id);
        if (!material || !available(material) || owns(material)) return null;
        Object.assign(material, { estadoPublicacion: 'reservado', contacto: { ...contacto, perfil: active } });
        return material;
      });
    },

    solicitudes() { return current().solicitudes; },
    coincidencias(material) {
      if (!owns(material) || !available(material)) return [];
      const terms = new Set(words(material.titulo));
      return store.solicitudes().filter((s) => (
        !owns(s) && !s.resuelta && !s.aceptada && s.categoria === material.categoria &&
        (s.modalidad === 'cualquiera' || s.modalidad === material.modalidad) &&
        !s.ofertas.some((o) => o.materialId === material.id && !o.cancelada) && words(s.titulo).some((word) => terms.has(word))
      ));
    },
    addSolicitud(data) {
      return update((state) => {
        const solicitud = { ...data, id: uid('s'), fecha: today(), ofertas: [], resuelta: false, propietario: active };
        state.solicitudes.unshift(solicitud);
        return solicitud;
      });
    },
    ofrecer(id, oferta) {
      return update((state) => {
        const solicitud = find(state.solicitudes, id);
        if (!solicitud || solicitud.resuelta || solicitud.aceptada || owns(solicitud) || !Object.hasOwn(R.MODALIDADES, oferta.modalidad)) return null;

        if (oferta.materialId) {
          const material = find(state.materiales, oferta.materialId);
          const repetida = solicitud.ofertas.some((o) => o.materialId === oferta.materialId && !o.cancelada);
          if (!owns(material) || !available(material) || material.categoria !== solicitud.categoria || repetida) return null;
          oferta = { ...oferta, modalidad: material.modalidad };
        }

        solicitud.ofertas.push({ ...oferta, id: uid('o'), fecha: today(), perfil: active });
        return solicitud;
      });
    },
    aceptarOferta(id, ofertaId) {
      return update((state) => {
        const solicitud = find(state.solicitudes, id);
        if (!owns(solicitud) || solicitud.resuelta || solicitud.aceptada) return null;
        const oferta = find(solicitud.ofertas, ofertaId);
        if (!oferta || oferta.cancelada || !Object.hasOwn(R.MODALIDADES, oferta.modalidad)) return null;

        if (oferta.materialId) {
          const material = find(state.materiales, oferta.materialId);
          if (!material || !available(material) || material.propietario !== oferta.perfil) return null;
          Object.assign(material, { estadoPublicacion: 'reservado', solicitudId: solicitud.id });
        }
        solicitud.aceptada = ofertaId;
        return solicitud;
      });
    },
    ajustarEntrega(tipo, id, datos = null) {
      return update((state) => {
        const esPedido = tipo === 'pedido';
        const item = find(esPedido ? state.solicitudes : state.materiales, id);
        if (!owns(item)) return null;
        if (esPedido ? item.resuelta || !item.aceptada : item.estadoPublicacion !== 'reservado' || item.solicitudId) return null;
        const oferta = esPedido ? find(item.ofertas, item.aceptada) : null;
        if (esPedido && !oferta) return null;
        const material = esPedido ? find(state.materiales, oferta.materialId) : item;
        if (esPedido && oferta.materialId && (!material || material.solicitudId !== item.id || material.estadoPublicacion !== 'reservado')) return null;

        if (datos) {
          const { lugar, fecha, confirmar } = datos;
          if (typeof lugar !== 'string' || lugar.trim().length < 3) return null;
          item.cita = { lugar: lugar.trim(), fecha };
          if (!confirmar) return item;
          if (esPedido) item.resuelta = true;
          if (material) material.estadoPublicacion = 'entregado';
          const entrega = record(state, material || item, esPedido ? oferta.modalidad : item.modalidad, lugar.trim(), fecha, material?.contacto?.perfil);
          if (esPedido) item.entrega = entrega;
          if (material) material.entrega = entrega;
        } else {
          if (esPedido) {
            oferta.cancelada = true;
            delete item.aceptada;
          }
          if (material) material.estadoPublicacion = 'disponible';
          delete item.cita;
        }
        if (material) {
          delete material.contacto;
          delete material.solicitudId;
        }
        return item;
      });
    },

    transacciones(demo = false) { return demo ? current().ejemplos : current().transacciones; },
    stats(demo = false) {
      const tx = store.transacciones(demo);
      const F = R.FACTORES;
      const porTipo = { donacion: 0, intercambio: 0, venta: 0 };
      const porCategoria = Object.fromEntries(Object.keys(R.CATEGORIAS).map((k) => [k, 0]));
      let kg = 0, ahorro = 0;
      const now = new Date();
      const meses = [];
      for (let i = 5; i >= 0; i--) {
        const dt = new Date(now.getFullYear(), now.getMonth() - i, 1);
        meses.push({ key: dt.getFullYear() + '-' + dt.getMonth(), label: dt.toLocaleDateString('es-NI', { month: 'short' }).replace('.', ''), donacion: 0, intercambio: 0, venta: 0 });
      }
      tx.forEach((t) => {
        porTipo[t.tipo]++;
        porCategoria[t.categoria]++;
        kg += F.kg[t.categoria] || 0.3;
        ahorro += (F.valor[t.categoria] || 200) * (t.tipo === 'venta' ? 0.5 : t.tipo === 'intercambio' ? 0.8 : 1);
        const dt = new Date(t.fecha);
        const m = meses.find((x) => x.key === dt.getFullYear() + '-' + dt.getMonth());
        if (m) m[t.tipo]++;
      });
      return {
        total: tx.length, porTipo, porCategoria, meses,
        kg: Math.round(kg), co2: Math.round(kg * F.co2PorKg), ahorro: Math.round(ahorro / 10) * 10,
        recientes: tx.slice(0, 8),
        disponibles: store.materiales().filter(available).length,
      };
    },
  };

  R.store = store;
})();

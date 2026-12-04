window.App = window.App || {};

(function () {
  'use strict';

  const CLAVE = 'ga_carrito';
  const CANTIDAD_MAXIMA = 10;
  const EVENTO_CAMBIO = 'carrito:cambio';

  function sanear(datos) {
    if (!Array.isArray(datos)) {
      return [];
    }
    const cantidadPorId = new Map();
    datos.forEach((entrada) => {
      if (!entrada || typeof entrada !== 'object') {
        return;
      }
      const { id, cantidad } = entrada;
      if (!Number.isInteger(id) || !Number.isInteger(cantidad) || cantidad < 1) {
        return;
      }
      if (!App.productos.obtenerPorId(id)) {
        return;
      }
      const acumulada = (cantidadPorId.get(id) || 0) + cantidad;
      cantidadPorId.set(id, Math.min(acumulada, CANTIDAD_MAXIMA));
    });
    return [...cantidadPorId].map(([id, cantidad]) => ({ id, cantidad }));
  }

  function obtener() {
    return sanear(App.storage.leer(CLAVE, []));
  }

  function guardarLista(lista) {
    App.storage.guardar(CLAVE, lista);
  }

  function emitirCambio() {
    document.dispatchEvent(new CustomEvent(EVENTO_CAMBIO));
  }

  function obtenerDetallado() {
    return obtener().map(({ id, cantidad }) => {
      const producto = App.productos.obtenerPorId(id);
      return { producto, cantidad, subtotal: producto.precio * cantidad };
    });
  }

  function agregar(id, cantidad = 1) {
    const producto = App.productos.obtenerPorId(id);
    if (!producto || !Number.isInteger(cantidad) || cantidad < 1) {
      return { ok: false, motivo: 'invalido' };
    }

    const lista = obtener();
    const existente = lista.find((item) => item.id === producto.id);
    const actual = existente ? existente.cantidad : 0;
    if (actual >= CANTIDAD_MAXIMA) {
      return { ok: false, motivo: 'maximo', producto, cantidad: actual };
    }

    const nueva = Math.min(actual + cantidad, CANTIDAD_MAXIMA);
    if (existente) {
      existente.cantidad = nueva;
    } else {
      lista.push({ id: producto.id, cantidad: nueva });
    }
    guardarLista(lista);
    emitirCambio();
    return { ok: true, producto, cantidad: nueva };
  }

  function cambiarCantidad(id, delta) {
    const idNumerico = Number(id);
    const lista = obtener();
    const item = lista.find((entrada) => entrada.id === idNumerico);
    if (!item || !Number.isInteger(delta)) {
      return { ok: false, motivo: 'inexistente' };
    }

    const nueva = item.cantidad + delta;
    if (nueva > CANTIDAD_MAXIMA) {
      return { ok: false, motivo: 'maximo', cantidad: item.cantidad };
    }
    if (nueva < 1) {
      return { ok: false, motivo: 'minimo', cantidad: item.cantidad };
    }

    item.cantidad = nueva;
    guardarLista(lista);
    emitirCambio();
    return { ok: true, cantidad: nueva };
  }

  function quitar(id) {
    const idNumerico = Number(id);
    const lista = obtener();
    const restantes = lista.filter((item) => item.id !== idNumerico);
    if (restantes.length === lista.length) {
      return false;
    }
    guardarLista(restantes);
    emitirCambio();
    return true;
  }

  function vaciar() {
    App.storage.eliminar(CLAVE);
    emitirCambio();
  }

  function cantidadTotal() {
    return obtener().reduce((suma, item) => suma + item.cantidad, 0);
  }

  function totalPrecio() {
    return obtenerDetallado().reduce((suma, item) => suma + item.subtotal, 0);
  }

  window.App.carrito = Object.freeze({
    CLAVE,
    CANTIDAD_MAXIMA,
    EVENTO_CAMBIO,
    obtener,
    obtenerDetallado,
    agregar,
    cambiarCantidad,
    quitar,
    vaciar,
    cantidadTotal,
    totalPrecio,
  });
})();
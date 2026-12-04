(function () {
  'use strict';

  const lista = document.getElementById('carrito-lista');
  if (!lista) {
    return;
  }

  if (!window.App || !App.productos || !App.componentes || !App.ui || !App.storage || !App.carrito) {
    console.error('[pagina-carrito] Faltan scripts. Orden esperado: productos, componentes, ui, storage, carrito, main, pagina-carrito');
    const aviso = document.createElement('p');
    aviso.textContent = 'No pudimos cargar el carrito. Probá recargar la página.';
    lista.replaceChildren(aviso);
    return;
  }

  const titulo = document.getElementById('titulo-carrito');
  const estadoVacio = document.getElementById('carrito-vacio');
  const contenido = document.getElementById('carrito-contenido');
  const pedidoConfirmado = document.getElementById('pedido-confirmado');
  const mensajePedido = document.getElementById('mensaje-pedido');
  const avisoAlmacenamiento = document.getElementById('aviso-almacenamiento');
  const textoCantidad = document.getElementById('carrito-cantidad');
  const textoTotal = document.getElementById('carrito-total');
  const botonVaciar = document.getElementById('btn-vaciar');
  const botonFinalizar = document.getElementById('btn-finalizar');

  let pedidoRegistrado = false;
  let focoPendiente = null;

  function renderizar() {
    const items = App.carrito.obtenerDetallado();
    const hayProductos = items.length > 0;
    if (hayProductos) {
      pedidoRegistrado = false;
    }

    estadoVacio.hidden = hayProductos || pedidoRegistrado;
    contenido.hidden = !hayProductos;
    pedidoConfirmado.hidden = !pedidoRegistrado;
    avisoAlmacenamiento.hidden = App.storage.estaPersistiendo();

    if (hayProductos) {
      App.componentes.renderizarLista(lista, items, App.componentes.crearFilaCarrito);
      const unidades = App.carrito.cantidadTotal();
      textoCantidad.textContent = `${unidades} ${unidades === 1 ? 'unidad' : 'unidades'}`;
      textoTotal.textContent = App.productos.formatearPrecio(App.carrito.totalPrecio());
    }

    restaurarFoco();
  }

  function restaurarFoco() {
    if (!focoPendiente) {
      return;
    }
    const { id, accion } = focoPendiente;
    focoPendiente = null;

    let destino = null;
    if (accion !== 'quitar') {
      const fila = lista.querySelector(`[data-id="${id}"]`);
      if (fila) {
        destino =
          fila.querySelector(`[data-accion="${accion}"]:not(:disabled)`) ||
          fila.querySelector('[data-accion="aumentar"]:not(:disabled), [data-accion="disminuir"]:not(:disabled)');
      }
    }
    (destino || titulo).focus();
  }

  function manejarClicFila(evento) {
    const boton = evento.target.closest('button[data-accion]');
    const fila = boton && boton.closest('[data-id]');
    if (!boton || !fila) {
      return;
    }

    const id = Number(fila.dataset.id);
    const accion = boton.dataset.accion;
    const producto = App.productos.obtenerPorId(id);
    focoPendiente = { id, accion };

    if (accion === 'aumentar' || accion === 'disminuir') {
      const resultado = App.carrito.cambiarCantidad(id, accion === 'aumentar' ? 1 : -1);
      if (resultado.ok) {
        App.ui.mostrarAviso(`Cantidad de ${producto.nombre}: ${resultado.cantidad}`);
      } else {
        focoPendiente = null;
      }
    } else if (accion === 'quitar') {
      App.carrito.quitar(id);
      App.ui.mostrarAviso(`${producto.nombre} quitado del carrito`);
    }
  }

  botonVaciar.addEventListener('click', () => {
    if (window.confirm('¿Querés vaciar el carrito?')) {
      focoPendiente = { id: null, accion: 'quitar' };
      App.carrito.vaciar();
      App.ui.mostrarAviso('Carrito vaciado');
    }
  });

  botonFinalizar.addEventListener('click', () => {
    if (App.carrito.cantidadTotal() === 0) {
      return;
    }
    pedidoRegistrado = true;
    App.carrito.vaciar();
    mensajePedido.focus();
  });

  lista.addEventListener('click', manejarClicFila);
  document.addEventListener(App.carrito.EVENTO_CAMBIO, renderizar);

  renderizar();
})();(function () {
  'use strict';

  const lista = document.getElementById('carrito-lista');
  if (!lista) {
    return;
  }

  if (!window.App || !App.productos || !App.componentes || !App.ui || !App.storage || !App.carrito) {
    console.error('[pagina-carrito] Faltan scripts. Orden esperado: productos, componentes, ui, storage, carrito, main, pagina-carrito');
    const aviso = document.createElement('p');
    aviso.textContent = 'No pudimos cargar el carrito. Probá recargar la página.';
    lista.replaceChildren(aviso);
    return;
  }

  const titulo = document.getElementById('titulo-carrito');
  const estadoVacio = document.getElementById('carrito-vacio');
  const contenido = document.getElementById('carrito-contenido');
  const pedidoConfirmado = document.getElementById('pedido-confirmado');
  const mensajePedido = document.getElementById('mensaje-pedido');
  const avisoAlmacenamiento = document.getElementById('aviso-almacenamiento');
  const textoCantidad = document.getElementById('carrito-cantidad');
  const textoTotal = document.getElementById('carrito-total');
  const botonVaciar = document.getElementById('btn-vaciar');
  const botonFinalizar = document.getElementById('btn-finalizar');

  let pedidoRegistrado = false;
  let focoPendiente = null;

  function renderizar() {
    const items = App.carrito.obtenerDetallado();
    const hayProductos = items.length > 0;
    if (hayProductos) {
      pedidoRegistrado = false;
    }

    estadoVacio.hidden = hayProductos || pedidoRegistrado;
    contenido.hidden = !hayProductos;
    pedidoConfirmado.hidden = !pedidoRegistrado;
    avisoAlmacenamiento.hidden = App.storage.estaPersistiendo();

    if (hayProductos) {
      App.componentes.renderizarLista(lista, items, App.componentes.crearFilaCarrito);
      const unidades = App.carrito.cantidadTotal();
      textoCantidad.textContent = `${unidades} ${unidades === 1 ? 'unidad' : 'unidades'}`;
      textoTotal.textContent = App.productos.formatearPrecio(App.carrito.totalPrecio());
    }

    restaurarFoco();
  }

  function restaurarFoco() {
    if (!focoPendiente) {
      return;
    }
    const { id, accion } = focoPendiente;
    focoPendiente = null;

    let destino = null;
    if (accion !== 'quitar') {
      const fila = lista.querySelector(`[data-id="${id}"]`);
      if (fila) {
        destino =
          fila.querySelector(`[data-accion="${accion}"]:not(:disabled)`) ||
          fila.querySelector('[data-accion="aumentar"]:not(:disabled), [data-accion="disminuir"]:not(:disabled)');
      }
    }
    (destino || titulo).focus();
  }

  function manejarClicFila(evento) {
    const boton = evento.target.closest('button[data-accion]');
    const fila = boton && boton.closest('[data-id]');
    if (!boton || !fila) {
      return;
    }

    const id = Number(fila.dataset.id);
    const accion = boton.dataset.accion;
    const producto = App.productos.obtenerPorId(id);
    focoPendiente = { id, accion };

    if (accion === 'aumentar' || accion === 'disminuir') {
      const resultado = App.carrito.cambiarCantidad(id, accion === 'aumentar' ? 1 : -1);
      if (resultado.ok) {
        App.ui.mostrarAviso(`Cantidad de ${producto.nombre}: ${resultado.cantidad}`);
      } else {
        focoPendiente = null;
      }
    } else if (accion === 'quitar') {
      App.carrito.quitar(id);
      App.ui.mostrarAviso(`${producto.nombre} quitado del carrito`);
    }
  }

  botonVaciar.addEventListener('click', () => {
    if (window.confirm('¿Querés vaciar el carrito?')) {
      focoPendiente = { id: null, accion: 'quitar' };
      App.carrito.vaciar();
      App.ui.mostrarAviso('Carrito vaciado');
    }
  });

  botonFinalizar.addEventListener('click', () => {
    if (App.carrito.cantidadTotal() === 0) {
      return;
    }
    pedidoRegistrado = true;
    App.carrito.vaciar();
    mensajePedido.focus();
  });

  lista.addEventListener('click', manejarClicFila);
  document.addEventListener(App.carrito.EVENTO_CAMBIO, renderizar);

  renderizar();
})();
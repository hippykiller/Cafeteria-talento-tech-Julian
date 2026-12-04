(function () {
  'use strict';

  const contenedorProductos = document.getElementById('productos-destacados');
  const contenedorResenas = document.getElementById('resenas-contenedor');

  if (!contenedorProductos && !contenedorResenas) {
    return;
  }

  const App = window.App;
  if (!App || !App.productos || !App.resenas || !App.componentes) {
    console.error(
      '[pagina-inicio] Faltan scripts. Orden esperado: productos.js, resenas.js, componentes.js, main.js, pagina-inicio.js'
    );
    [contenedorProductos, contenedorResenas].forEach((contenedor) => {
      if (contenedor) {
        const aviso = document.createElement('p');
        aviso.textContent = 'No pudimos cargar esta sección. Probá recargar la página.';
        contenedor.replaceChildren(aviso);
      }
    });
    return;
  }

  if (contenedorProductos) {
    App.componentes.renderizarLista(
      contenedorProductos,
      App.productos.obtenerDestacados(),
      App.componentes.crearTarjetaProducto
    );
  }

  if (contenedorResenas) {
    App.componentes.renderizarLista(
      contenedorResenas,
      App.resenas.lista,
      App.componentes.crearTarjetaResena
    );
  }
})();
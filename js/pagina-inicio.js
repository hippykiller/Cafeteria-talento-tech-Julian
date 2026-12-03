/**
 * js/pagina-inicio.js
 * ---------------------------------------------------------------------------
 * RESPONSABILIDAD: armar la página de inicio (index.html) con los datos:
 * dibuja los productos destacados y las reseñas en sus contenedores.
 *
 * FLUJO:  datos (App.productos / App.resenas)
 *           -> componentes (App.componentes crea las tarjetas)
 *           -> este archivo decide QUÉ datos van en QUÉ contenedor del HTML.
 *
 * CONEXIÓN CON EL HTML: busca por id los contenedores vacíos
 *   #productos-destacados  y  #resenas-contenedor
 *
 * ORDEN DE CARGA: el último de todos (necesita productos, resenas y componentes).
 * ---------------------------------------------------------------------------
 */
(function () {
  'use strict';

  const contenedorProductos = document.getElementById('productos-destacados');
  const contenedorResenas = document.getElementById('resenas-contenedor');

  // Si la página no tiene estos contenedores, este script no hace nada.
  if (!contenedorProductos && !contenedorResenas) {
    return;
  }

  // Si falta algún script (por ejemplo, un orden de <script> incorrecto), avisamos
  // claramente en la consola y mostramos un mensaje, en vez de romper con un error críptico.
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
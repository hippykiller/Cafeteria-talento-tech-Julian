/**
 * js/main.js

 * RESPONSABILIDAD: 
 *     menú hamburguesa.
 *     contador 
 *     "Agrega al carrito".
 
 
 * CONEXIÓN CON EL HTML: 
 
 */
(function () {
  'use strict';

  const TEXTO_ABRIR = 'Abrir menú de navegación';
  const TEXTO_CERRAR = 'Cerrar menú de navegación';

 
  function iniciarMenu() {
    const boton = document.querySelector('.btn-menu');
    const lista = document.querySelector('.menu-list');
    if (!boton || !lista) {
      return; 
    }

    function establecerMenu(abierto) {
      lista.classList.toggle('open', abierto);
      boton.setAttribute('aria-expanded', String(abierto));
      boton.setAttribute('aria-label', abierto ? TEXTO_CERRAR : TEXTO_ABRIR);
    }

   
    boton.addEventListener('click', () => {
      establecerMenu(!lista.classList.contains('open'));
    });

    
    lista.addEventListener('click', (evento) => {
      if (evento.target.closest('a')) {
        establecerMenu(false);
      }
    });

    
    document.addEventListener('keydown', (evento) => {
      if (evento.key === 'Escape' && lista.classList.contains('open')) {
        establecerMenu(false);
        boton.focus();
      }
    });
  }

 
  function actualizarContadorCarrito() {
    const insignia = document.getElementById('contador-carrito');
    const enlace = document.getElementById('enlace-carrito');
    if (!insignia || !enlace) {
      return; // esta página no muestra el contador
    }
    const total = App.carrito.cantidadTotal();
    insignia.textContent = String(total);
    insignia.hidden = total === 0;
    enlace.setAttribute(
      'aria-label',
      total === 0 ? 'Carrito, vacío' : `Carrito, ${total} ${total === 1 ? 'producto' : 'productos'}`
    );
  }

  let avisoSinPersistenciaMostrado = false;

 
  function manejarClicAgregar(evento) {
    const boton = evento.target.closest('[data-accion="agregar"]');
    if (!boton) {
      return;
    }
    const tarjeta = boton.closest('[data-id]');
    if (!tarjeta) {
      return;
    }

    const resultado = App.carrito.agregar(tarjeta.dataset.id);
    if (resultado.ok) {
      const detalle = resultado.cantidad > 1 ? ` (${resultado.cantidad} en el carrito)` : '';
      App.ui.mostrarAviso(`${resultado.producto.nombre} agregado${detalle}`);
      if (!App.storage.estaPersistiendo() && !avisoSinPersistenciaMostrado) {
        avisoSinPersistenciaMostrado = true;
        App.ui.mostrarAviso(
          'Tu navegador no permite guardar datos: el carrito se perderá al cambiar de página o recargar.'
        );
      }
    } else if (resultado.motivo === 'maximo') {
      App.ui.mostrarAviso(`Máximo ${App.carrito.CANTIDAD_MAXIMA} unidades por producto.`);
    }
  }

  function iniciarCarrito() {
    if (!window.App || !App.carrito || !App.storage) {
      console.warn('[main] Faltan scripts del carrito (storage.js / carrito.js): se omite el contador.');
      return;
    }
    actualizarContadorCarrito();

    
    document.addEventListener(App.carrito.EVENTO_CAMBIO, actualizarContadorCarrito);

    
    window.addEventListener('storage', (evento) => {
      if (evento.key === App.carrito.CLAVE || evento.key === null) {
        document.dispatchEvent(new CustomEvent(App.carrito.EVENTO_CAMBIO));
      }
    });

    
    if (App.ui) {
      document.addEventListener('click', manejarClicAgregar);
    }
  }

  iniciarMenu();
  iniciarCarrito();
})();

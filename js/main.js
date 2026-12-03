/**
 * js/main.js
 * ---------------------------------------------------------------------------
 * RESPONSABILIDAD: comportamiento COMÚN a todas las páginas del sitio.
 * Hoy: el menú hamburguesa. (Más adelante: el contador del carrito en el menú.)
 * No publica nada en `App`: solo "arranca" cosas al cargarse.
 *
 * Reemplaza al <script> que estaba escrito dentro de index.html.
 *
 * CONEXIÓN CON EL HTML: busca `.btn-menu` (botón) y `.menu-list` (lista de enlaces).
 * ORDEN DE CARGA: después de los scripts de datos y componentes.
 * ---------------------------------------------------------------------------
 */
(function () {
  'use strict';

  const TEXTO_ABRIR = 'Abrir menú de navegación';
  const TEXTO_CERRAR = 'Cerrar menú de navegación';

  /**
   * Menú hamburguesa (visible solo en pantallas chicas).
   * Un único lugar (`establecerMenu`) cambia el estado, así el botón, los
   * enlaces y la tecla Escape siempre dejan todo consistente.
   */
  function iniciarMenu() {
    const boton = document.querySelector('.btn-menu');
    const lista = document.querySelector('.menu-list');
    if (!boton || !lista) {
      return; // la página no tiene menú: no hay nada que hacer
    }

    function establecerMenu(abierto) {
      lista.classList.toggle('open', abierto);
      boton.setAttribute('aria-expanded', String(abierto));
      boton.setAttribute('aria-label', abierto ? TEXTO_CERRAR : TEXTO_ABRIR);
    }

    // 1) Clic en el botón: alterna abierto/cerrado.
    boton.addEventListener('click', () => {
      establecerMenu(!lista.classList.contains('open'));
    });

    // 2) Clic en un enlace: cierra el menú, así no tapa la sección de destino.
    lista.addEventListener('click', (evento) => {
      if (evento.target.closest('a')) {
        establecerMenu(false);
      }
    });

    // 3) Tecla Escape: cierra el menú y devuelve el foco al botón (accesibilidad).
    document.addEventListener('keydown', (evento) => {
      if (evento.key === 'Escape' && lista.classList.contains('open')) {
        establecerMenu(false);
        boton.focus();
      }
    });
  }

  iniciarMenu();
})();
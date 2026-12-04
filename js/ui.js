window.App = window.App || {};

(function () {
  'use strict';

  const DURACION_AVISO_MS = 3500;
  const MAXIMO_AVISOS_VISIBLES = 3;

  const contenedorAvisos = document.createElement('div');
  contenedorAvisos.className = 'avisos';
  contenedorAvisos.setAttribute('role', 'status');
  contenedorAvisos.setAttribute('aria-live', 'polite');
  document.body.append(contenedorAvisos);

  function mostrarAviso(mensaje) {
    const aviso = document.createElement('p');
    aviso.className = 'aviso';
    aviso.textContent = mensaje;
    contenedorAvisos.append(aviso);

    while (contenedorAvisos.children.length > MAXIMO_AVISOS_VISIBLES) {
      contenedorAvisos.firstElementChild.remove();
    }
    setTimeout(() => aviso.remove(), DURACION_AVISO_MS);
  }

  window.App.ui = Object.freeze({ mostrarAviso });
})();
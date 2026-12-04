(function () {
  'use strict';

  const lista = document.getElementById('lista-productos');
  if (!lista) {
    return;
  }

  if (!window.App || !App.productos || !App.componentes) {
    console.error('[pagina-menu] Faltan scripts. Orden esperado: productos.js, componentes.js, ..., main.js, pagina-menu.js');
    const aviso = document.createElement('p');
    aviso.textContent = 'No pudimos cargar el menú. Probá recargar la página.';
    lista.replaceChildren(aviso);
    return;
  }

  const formulario = document.getElementById('form-filtros');
  const buscador = document.getElementById('buscador');
  const selectCategoria = document.getElementById('filtro-categoria');
  const selectOrden = document.getElementById('orden');
  const botonLimpiar = document.getElementById('btn-limpiar');
  const contador = document.getElementById('contador-resultados');
  const sinResultados = document.getElementById('sin-resultados');

  function agregarOpciones(select, opciones) {
    opciones.forEach((opcion) => select.append(new Option(opcion.nombre, opcion.id)));
  }

  function actualizar() {
    const resultados = App.productos.filtrar({
      texto: buscador.value,
      categoria: selectCategoria.value,
      orden: selectOrden.value,
    });

    App.componentes.renderizarLista(lista, resultados, App.componentes.crearTarjetaProducto);

    const cantidad = resultados.length;
    contador.textContent = `${cantidad} ${cantidad === 1 ? 'producto' : 'productos'}`;
    sinResultados.hidden = cantidad !== 0;
  }

  agregarOpciones(selectCategoria, App.productos.categorias);
  agregarOpciones(selectOrden, App.productos.ordenes);

  buscador.addEventListener('input', actualizar);
  selectCategoria.addEventListener('change', actualizar);
  selectOrden.addEventListener('change', actualizar);

  formulario.addEventListener('submit', (evento) => evento.preventDefault());

  botonLimpiar.addEventListener('click', () => {
    formulario.reset();
    actualizar();
    buscador.focus();
  });

  actualizar();
})();
window.App = window.App || {};

(function () {
  'use strict';

  const ESTRELLAS_MAXIMAS = 5;

  const ANCHO_IMAGEN = 300;
  const ALTO_IMAGEN = 200;

  const VARIANTES_ETIQUETA = Object.freeze({
    Ceremonial: 'ceremonial',
  });

  const SVG_RESPALDO =
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300">' +
    '<rect width="400" height="300" fill="#E8DCC8"/>' +
    '<g fill="none" stroke="#7C9A7E" stroke-width="8" stroke-linecap="round" stroke-linejoin="round">' +
    '<path d="M135 140h120v50a50 50 0 0 1-50 50h-20a50 50 0 0 1-50-50z"/>' +
    '<path d="M255 155h18a22 22 0 0 1 0 44h-22"/>' +
    '<path d="M110 255h170"/>' +
    '<path d="M170 118c-10-12 10-20 0-32M215 118c-10-12 10-20 0-32"/>' +
    '</g></svg>';
  const IMAGEN_DE_RESPALDO = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(SVG_RESPALDO);

  function crearElemento(tag, { clase = '', texto = '', atributos = {} } = {}, hijos = []) {
    const elemento = document.createElement(tag);
    if (clase) {
      elemento.className = clase;
    }
    if (texto) {
      elemento.textContent = texto;
    }
    Object.entries(atributos).forEach(([nombre, valor]) => {
      elemento.setAttribute(nombre, valor);
    });
    hijos.forEach((hijo) => elemento.append(hijo));
    return elemento;
  }

  function crearImagenProducto(producto) {
    const imagen = document.createElement('img');
    imagen.addEventListener(
      'error',
      () => {
        imagen.src = IMAGEN_DE_RESPALDO;
      },
      { once: true }
    );
    imagen.alt = producto.alt;
    imagen.width = ANCHO_IMAGEN;
    imagen.height = ALTO_IMAGEN;
    imagen.loading = 'lazy';
    imagen.src = producto.imagen;
    return imagen;
  }

  function crearEstrellas(cantidad) {
    const valida = Number.isFinite(cantidad) ? Math.round(cantidad) : 0;
    const llenas = Math.max(0, Math.min(ESTRELLAS_MAXIMAS, valida));
    const simbolos = '★'.repeat(llenas) + '☆'.repeat(ESTRELLAS_MAXIMAS - llenas);
    const descripcion = `Calificación de ${llenas} ${llenas === 1 ? 'estrella' : 'estrellas'}`;
    return crearElemento('div', {
      clase: 'resena-stars',
      texto: simbolos,
      atributos: { role: 'img', 'aria-label': descripcion },
    });
  }

  function crearTarjetaProducto(producto) {
    const envoltorioImagen = crearElemento('div', { clase: 'card-imagen-wrapper' }, [
      crearImagenProducto(producto),
    ]);

    if (producto.etiqueta) {
      const variante = VARIANTES_ETIQUETA[producto.etiqueta];
      envoltorioImagen.append(
        crearElemento('span', {
          clase: variante ? `badge-tag ${variante}` : 'badge-tag',
          texto: producto.etiqueta,
        })
      );
    }

    const boton = crearElemento('button', {
      clase: 'btn-primario',
      texto: 'Agregar al carrito',
      atributos: {
        type: 'button',
        'aria-label': `Agregar al carrito: ${producto.nombre}`,
        'data-accion': 'agregar',
      },
    });

    const pie = crearElemento('div', { clase: 'card-footer-action' }, [
      crearElemento('span', {
        clase: 'precio',
        texto: App.productos.formatearPrecio(producto.precio),
      }),
      boton,
    ]);

    const contenido = crearElemento('div', { clase: 'card-content' }, [
      crearElemento('h3', { texto: producto.nombre }),
      crearElemento('p', { texto: producto.descripcion }),
      pie,
    ]);

    return crearElemento('article', {
      clase: 'card-producto',
      atributos: { 'data-id': String(producto.id) },
    }, [envoltorioImagen, contenido]);
  }

  function crearTarjetaResena(resena) {
    const autor = crearElemento('footer', {}, [
      `— ${resena.nombre} `,
      crearElemento('small', { texto: resena.rol }),
    ]);

    return crearElemento('article', { clase: 'resena-card' }, [
      crearEstrellas(resena.estrellas),
      crearElemento('p', { texto: `"${resena.texto}"` }),
      autor,
    ]);
  }

  function crearFilaCarrito({ producto, cantidad, subtotal }) {
    const { formatearPrecio } = App.productos;

    const botonDisminuir = crearElemento('button', {
      texto: '−',
      atributos: {
        type: 'button',
        'data-accion': 'disminuir',
        'aria-label': `Disminuir cantidad de ${producto.nombre}`,
      },
    });
    botonDisminuir.disabled = cantidad <= 1;

    const botonAumentar = crearElemento('button', {
      texto: '+',
      atributos: {
        type: 'button',
        'data-accion': 'aumentar',
        'aria-label': `Aumentar cantidad de ${producto.nombre}`,
      },
    });
    botonAumentar.disabled = cantidad >= App.carrito.CANTIDAD_MAXIMA;

    const control = crearElemento(
      'div',
      { clase: 'cantidad-control', atributos: { role: 'group', 'aria-label': `Cantidad de ${producto.nombre}` } },
      [botonDisminuir, crearElemento('span', { clase: 'cantidad-valor', texto: String(cantidad) }), botonAumentar]
    );

    const acciones = crearElemento('div', { clase: 'carrito-item-acciones' }, [
      control,
      crearElemento('p', { clase: 'carrito-item-subtotal' }, [
        crearElemento('span', { clase: 'solo-lectores', texto: 'Subtotal: ' }),
        formatearPrecio(subtotal),
      ]),
      crearElemento('button', {
        clase: 'btn-quitar',
        texto: 'Quitar',
        atributos: {
          type: 'button',
          'data-accion': 'quitar',
          'aria-label': `Quitar ${producto.nombre} del carrito`,
        },
      }),
    ]);

    return crearElemento('li', { clase: 'carrito-item', atributos: { 'data-id': String(producto.id) } }, [
      crearElemento('div', { clase: 'carrito-item-imagen' }, [crearImagenProducto(producto)]),
      crearElemento('div', { clase: 'carrito-item-info' }, [
        crearElemento('h3', { texto: producto.nombre }),
        crearElemento('p', { clase: 'carrito-item-precio', texto: `${formatearPrecio(producto.precio)} c/u` }),
      ]),
      acciones,
    ]);
  }

  function renderizarLista(contenedor, items, funcionCreadora) {
    const fragmento = document.createDocumentFragment();
    items.forEach((item) => fragmento.append(funcionCreadora(item)));
    contenedor.replaceChildren(fragmento);
  }

  window.App.componentes = Object.freeze({
    crearTarjetaProducto,
    crearTarjetaResena,
    crearFilaCarrito,
    renderizarLista,
  });
})();

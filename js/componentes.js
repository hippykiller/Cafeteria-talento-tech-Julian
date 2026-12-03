/**
 * js/componentes.js
 * ---------------------------------------------------------------------------
 * RESPONSABILIDAD: convertir DATOS (objetos de productos y reseñas) en
 * ELEMENTOS DEL DOM (tarjetas). Es la capa de "presentación" reutilizable:
 * la página de inicio y, más adelante, el menú, usan las MISMAS tarjetas.
 *
 * CÓMO SE CONECTA: se publica en `window.App.componentes`.
 *   App.componentes.crearTarjetaProducto(producto)  -> <article> listo para insertar
 *   App.componentes.crearTarjetaResena(resena)      -> <article> listo para insertar
 *   App.componentes.renderizarLista(contenedor, items, funcionCreadora)
 *
 * DEPENDENCIAS: usa App.productos.formatearPrecio(), pero solo cuando se
 * ejecuta una función (no al cargar el archivo).
 * ORDEN DE CARGA: después de productos.js, antes de main.js y pagina-*.js.
 *
 * DECISIÓN DE SEGURIDAD: todo el contenido se inserta con `textContent` y
 * `createElement`, NUNCA con `innerHTML`. Así, aunque un dato contuviera
 * etiquetas HTML, se mostraría como texto y no se ejecutaría (previene XSS).
 * ---------------------------------------------------------------------------
 */
window.App = window.App || {};

(function () {
  'use strict';

  const ESTRELLAS_MAXIMAS = 5;

  // Reservan espacio para la imagen y evitan "saltos" de diseño al cargar.
  // El tamaño real con el que se ve lo define el CSS (.card-imagen-wrapper img).
  const ANCHO_IMAGEN = 300;
  const ALTO_IMAGEN = 200;

  // Etiquetas con aspecto especial. El CSS ya define `.badge-tag.ceremonial`.
  // Las demás etiquetas usan el estilo base de `.badge-tag`.
  const VARIANTES_ETIQUETA = Object.freeze({
    Ceremonial: 'ceremonial',
  });

  // Imagen de reemplazo (taza de café en SVG) que se muestra si el archivo de la
  // foto no existe. Va "embebida" como data URI: no depende de ningún archivo ni
  // de internet, así que también funciona al abrir el sitio con file://.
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

  /**
   * Crea un elemento HTML de forma segura y compacta.
   * @param {string} tag Nombre de la etiqueta ("div", "p"...).
   * @param {{clase?: string, texto?: string, atributos?: Object}} [opciones]
   * @param {Array<Node|string>} [hijos] Elementos (o textos) que van adentro.
   * @returns {HTMLElement}
   */
  function crearElemento(tag, { clase = '', texto = '', atributos = {} } = {}, hijos = []) {
    const elemento = document.createElement(tag);
    if (clase) {
      elemento.className = clase;
    }
    if (texto) {
      elemento.textContent = texto; // textContent: el texto NUNCA se interpreta como HTML
    }
    Object.entries(atributos).forEach(([nombre, valor]) => {
      elemento.setAttribute(nombre, valor);
    });
    hijos.forEach((hijo) => elemento.append(hijo));
    return elemento;
  }

  /**
   * Crea el <img> del producto. Si la foto no carga, usa la imagen de respaldo.
   */
  function crearImagenProducto(producto) {
    const imagen = document.createElement('img');
    // El listener se registra ANTES de asignar `src`; `once` evita un bucle
    // infinito si la imagen de respaldo también fallara.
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

  /**
   * Crea las estrellas de una reseña: 4 -> "★★★★☆", con una descripción
   * accesible ("Calificación de 4 estrellas") para lectores de pantalla.
   */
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

  /**
   * Crea la tarjeta de un producto. La estructura y las clases son las mismas
   * que tenía el HTML escrito a mano, así que el CSS existente se aplica igual.
   * @param {object} producto Un elemento de App.productos.lista.
   * @returns {HTMLElement}
   */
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
        // El nombre accesible CONTIENE el texto visible y agrega de qué producto se trata.
        'aria-label': `Agregar al carrito: ${producto.nombre}`,
        // Gancho para la etapa del carrito: un solo listener lo detectará por este atributo.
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

  /**
   * Crea la tarjeta de una reseña de cliente.
   * @param {object} resena Un elemento de App.resenas.lista.
   * @returns {HTMLElement}
   */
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

  /**
   * Dibuja una lista de elementos dentro de un contenedor, reemplazando lo que
   * hubiera. Arma todo en un DocumentFragment (un "contenedor invisible") y lo
   * inserta de una sola vez: es más eficiente que insertar de a uno.
   * @param {HTMLElement} contenedor Dónde dibujar.
   * @param {Array} items Los datos.
   * @param {function(object): HTMLElement} funcionCreadora Convierte un dato en un elemento.
   */
  function renderizarLista(contenedor, items, funcionCreadora) {
    const fragmento = document.createDocumentFragment();
    items.forEach((item) => fragmento.append(funcionCreadora(item)));
    contenedor.replaceChildren(fragmento);
  }

  window.App.componentes = Object.freeze({
    crearTarjetaProducto,
    crearTarjetaResena,
    renderizarLista,
  });
})();
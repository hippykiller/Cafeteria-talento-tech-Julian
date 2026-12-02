/**
 * js/productos.js
 * ---------------------------------------------------------------------------
 * RESPONSABILIDAD: ser la ÚNICA fuente de verdad del catálogo (productos y
 * categorías). Ninguna otra parte del sitio debe escribir precios o nombres a
 * mano: el HTML se generará a partir de estos datos (etapas siguientes).
 *
 * CÓMO SE CONECTA: este archivo cuelga su contenido de `window.App.productos`.
 * Otros scripts lo usan así:   App.productos.lista
 *                              App.productos.formatearPrecio(4500)  // "$4.500"
 *
 * ORDEN DE CARGA: no depende de ningún otro script.
 *
 * NOTA SOBRE IMÁGENES: las rutas son relativas a la PÁGINA HTML que las muestra
 * (no a este archivo). Como todas las páginas están en la raíz del proyecto,
 * "static/images/productos/..." funciona en todas.
 * ---------------------------------------------------------------------------
 */

// Namespace único del proyecto. Si ya existe (porque cargó otro script antes),
// lo reutiliza; si no, lo crea. Esta línea va al comienzo de cada archivo JS.
window.App = window.App || {};

// La función se ejecuta apenas se carga el archivo (IIFE). Todo lo que se declara
// adentro queda PRIVADO: solo se expone lo que asignemos a `App.productos`.
(function () {
  'use strict'; // modo estricto: convierte errores silenciosos en errores visibles

  const RUTA_IMAGENES = 'static/images/productos/';

  /**
   * Congela una lista y sus elementos para que nadie los modifique por error
   * (por ejemplo, un bug del carrito que cambie un precio). En modo estricto,
   * intentar modificarlos lanza un error claro en la consola.
   */
  function congelarLista(lista) {
    lista.forEach((elemento) => Object.freeze(elemento));
    return Object.freeze(lista);
  }

  const CATEGORIAS = congelarLista([
    { id: 'cafes', nombre: 'Cafés' },
    { id: 'bebidas', nombre: 'Bebidas especiales' },
    { id: 'pasteleria', nombre: 'Pastelería' },
  ]);

  /*
   * Cada producto tiene EXACTAMENTE estas propiedades:
   *   id          number   identificador único (no se reutiliza)
   *   nombre      string
   *   categoria   string   debe coincidir con un `id` de CATEGORIAS
   *   descripcion string   máx. 120 caracteres
   *   precio      number   pesos argentinos, entero, sin separadores
   *   imagen      string   ruta relativa SIN barra inicial
   *   alt         string   texto alternativo (ajustalo a la foto real que elijas)
   *   etiqueta    string | null   cartelito sobre la imagen ("Top Ventas"...)
   *   destacado   boolean  true => aparece en la portada
   */
  const PRODUCTOS = congelarLista([
    {
      id: 1,
      nombre: 'Espresso Origen',
      categoria: 'cafes',
      descripcion: 'Blend intenso con notas a chocolate amargo, caramelo y avellanas tostadas. Ideal para comenzar la mañana.',
      precio: 4500,
      imagen: RUTA_IMAGENES + 'espresso-origen.webp',
      alt: 'Taza de café espresso humeante sobre mesa de madera',
      etiqueta: 'Top Ventas',
      destacado: true,
    },
    {
      id: 2,
      nombre: 'Latte Suave',
      categoria: 'cafes',
      descripcion: 'Granos de tueste medio balanceados a la perfección para bebidas con leche. Acidez baja y dulzor natural.',
      precio: 5200,
      imagen: RUTA_IMAGENES + 'latte-suave.webp',
      alt: 'Arte latte en una taza de café cappuccino',
      etiqueta: null,
      destacado: true,
    },
    {
      id: 3,
      nombre: 'Matcha Premium',
      categoria: 'bebidas',
      descripcion: 'Té verde japonés 100% puro de grado ceremonial. Antioxidante, revitalizante y de perfil herbal auténtico.',
      precio: 7800,
      imagen: RUTA_IMAGENES + 'matcha-premium.webp',
      alt: 'Taza de matcha latte color verde vibrante',
      etiqueta: 'Ceremonial',
      destacado: true,
    },
    {
      id: 4,
      nombre: 'Cappuccino Clásico',
      categoria: 'cafes',
      descripcion: 'Espresso con leche vaporizada y una capa de espuma cremosa. Equilibrado, suave y reconfortante.',
      precio: 4900,
      imagen: RUTA_IMAGENES + 'cappuccino-clasico.webp',
      alt: 'Cappuccino con espuma cremosa servido en una taza',
      etiqueta: null,
      destacado: false,
    },
    {
      id: 5,
      nombre: 'Cold Brew',
      categoria: 'bebidas',
      descripcion: 'Café extraído en frío, de sabor suave y refrescante y baja acidez. Se sirve bien helado.',
      precio: 5800,
      imagen: RUTA_IMAGENES + 'cold-brew.webp',
      alt: 'Vaso de cold brew con hielo',
      etiqueta: 'Nuevo',
      destacado: false,
    },
    {
      id: 6,
      nombre: 'Chocolate Caliente',
      categoria: 'bebidas',
      descripcion: 'Chocolate cremoso servido bien caliente. Ideal para una tarde fría o para acompañar tu porción favorita.',
      precio: 5400,
      imagen: RUTA_IMAGENES + 'chocolate-caliente.webp',
      alt: 'Taza de chocolate caliente humeante',
      etiqueta: null,
      destacado: false,
    },
    {
      id: 7,
      nombre: 'Medialunas de Manteca (x3)',
      categoria: 'pasteleria',
      descripcion: 'Tres medialunas de manteca, livianas y con el punto justo de dulzor. Perfectas para acompañar tu café.',
      precio: 3900,
      imagen: RUTA_IMAGENES + 'medialunas-manteca.webp',
      alt: 'Medialunas de manteca recién horneadas',
      etiqueta: null,
      destacado: false,
    },
    {
      id: 8,
      nombre: 'Brownie con Nueces',
      categoria: 'pasteleria',
      descripcion: 'Brownie húmedo de chocolate con nueces. Intenso, tierno por dentro y con borde apenas crocante.',
      precio: 4300,
      imagen: RUTA_IMAGENES + 'brownie-nueces.webp',
      alt: 'Porción de brownie de chocolate con nueces',
      etiqueta: null,
      destacado: false,
    },
    {
      id: 9,
      nombre: 'Cheesecake de Frutos Rojos',
      categoria: 'pasteleria',
      descripcion: 'Base crocante, crema suave de queso y cobertura de frutos rojos. Una porción para compartir.',
      precio: 6200,
      imagen: RUTA_IMAGENES + 'cheesecake-frutos-rojos.webp',
      alt: 'Porción de cheesecake con cobertura de frutos rojos',
      etiqueta: 'Favorito',
      destacado: false,
    },
  ]);

  // Formateador de números con separador de miles argentino (4.500).
  // `useGrouping: 'always'` fuerza el separador también en números de 4 dígitos,
  // porque algunos motores del navegador lo omiten en ciertos idiomas.
  const formateadorNumero = new Intl.NumberFormat('es-AR', {
    maximumFractionDigits: 0,
    useGrouping: 'always',
  });

  /**
   * Convierte un número en un precio legible: 4500 -> "$4.500".
   * Se arma el "$" a mano porque `style: 'currency'` agregaría un espacio
   * ("$ 4.500") y el diseño actual del sitio usa "$4.500".
   * @param {number} valor Precio en pesos.
   * @returns {string} Precio formateado, o "—" si el valor no es un número válido.
   */
  function formatearPrecio(valor) {
    if (typeof valor !== 'number' || !Number.isFinite(valor)) {
      return '—';
    }
    return '$' + formateadorNumero.format(valor);
  }

  /**
   * Busca un producto por id. Acepta number o string, porque los ids que se
   * leen del HTML (data-id) o de localStorage suelen llegar como texto.
   * @param {number|string} id
   * @returns {object|undefined} El producto, o undefined si no existe.
   */
  function obtenerPorId(id) {
    if (typeof id !== 'number' && typeof id !== 'string') {
      return undefined;
    }
    const idNumerico = Number(id);
    return PRODUCTOS.find((producto) => producto.id === idNumerico);
  }

  /**
   * @returns {object[]} Los productos marcados como `destacado` (portada).
   */
  function obtenerDestacados() {
    return PRODUCTOS.filter((producto) => producto.destacado);
  }

  /**
   * @param {string} idCategoria Por ejemplo "cafes".
   * @returns {string} Nombre legible ("Cafés"), o "" si la categoría no existe.
   */
  function obtenerNombreCategoria(idCategoria) {
    const categoria = CATEGORIAS.find((cat) => cat.id === idCategoria);
    return categoria ? categoria.nombre : '';
  }

  // Lo único que se publica hacia afuera. Se congela para que nadie lo pise.
  window.App.productos = Object.freeze({
    categorias: CATEGORIAS,
    lista: PRODUCTOS,
    formatearPrecio,
    obtenerPorId,
    obtenerDestacados,
    obtenerNombreCategoria,
  });
})();

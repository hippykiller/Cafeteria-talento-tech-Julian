window.App = window.App || {};

(function () {
  'use strict';

  const RUTA_IMAGENES = 'static/images/productos/';

  function congelarLista(lista) {
    lista.forEach((elemento) => Object.freeze(elemento));
    return Object.freeze(lista);
  }

  const CATEGORIAS = congelarLista([
    { id: 'cafes', nombre: 'Cafés' },
    { id: 'bebidas', nombre: 'Bebidas especiales' },
    { id: 'pasteleria', nombre: 'Pastelería' },
  ]);

  const ORDENES = congelarLista([
    { id: 'original', nombre: 'Predeterminado' },
    { id: 'precio-asc', nombre: 'Precio: menor a mayor' },
    { id: 'precio-desc', nombre: 'Precio: mayor a menor' },
    { id: 'nombre', nombre: 'Nombre: A-Z' },
  ]);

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

  const formateadorNumero = new Intl.NumberFormat('es-AR', {
    maximumFractionDigits: 0,
    useGrouping: 'always',
  });

  function formatearPrecio(valor) {
    if (typeof valor !== 'number' || !Number.isFinite(valor)) {
      return '—';
    }
    return '$' + formateadorNumero.format(valor);
  }

  function obtenerPorId(id) {
    if (typeof id !== 'number' && typeof id !== 'string') {
      return undefined;
    }
    const idNumerico = Number(id);
    return PRODUCTOS.find((producto) => producto.id === idNumerico);
  }

  function obtenerDestacados() {
    return PRODUCTOS.filter((producto) => producto.destacado);
  }

  function obtenerNombreCategoria(idCategoria) {
    const categoria = CATEGORIAS.find((cat) => cat.id === idCategoria);
    return categoria ? categoria.nombre : '';
  }

  function normalizarTexto(texto) {
    return String(texto).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  }

  function filtrar({ texto = '', categoria = 'todas', orden = 'original' } = {}) {
    const palabras = normalizarTexto(texto).split(/\s+/).filter(Boolean);

    const resultado = PRODUCTOS.filter((producto) => {
      const coincideCategoria = categoria === 'todas' || producto.categoria === categoria;
      const nombre = normalizarTexto(producto.nombre);
      const coincideTexto = palabras.every((palabra) => nombre.includes(palabra));
      return coincideCategoria && coincideTexto;
    });

    if (orden === 'precio-asc') {
      resultado.sort((a, b) => a.precio - b.precio);
    } else if (orden === 'precio-desc') {
      resultado.sort((a, b) => b.precio - a.precio);
    } else if (orden === 'nombre') {
      resultado.sort((a, b) => a.nombre.localeCompare(b.nombre, 'es', { sensitivity: 'base' }));
    }
    return resultado;
  }

  window.App.productos = Object.freeze({
    categorias: CATEGORIAS,
    ordenes: ORDENES,
    lista: PRODUCTOS,
    formatearPrecio,
    obtenerPorId,
    obtenerDestacados,
    obtenerNombreCategoria,
    filtrar,
  });
})();
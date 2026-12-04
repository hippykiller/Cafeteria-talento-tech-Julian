# Grano & Aroma | Cafetería de Especialidad

Sitio web multipágina de una cafetería de especialidad, desarrollado como **proyecto final de Talento Tech (Frontend)**. Está hecho solo con **HTML5, CSS3 y JavaScript vanilla** (sin frameworks, sin backend y sin herramientas de compilación).

## Enlaces

- **Repositorio:** [github.com/hippykiller/Cafeteria-talento-tech-Julian](https://github.com/hippykiller/Cafeteria-talento-tech-Julian)
- **Demo publicada:** [hippykiller.github.io/Cafeteria-talento-tech-Julian](https://hippykiller.github.io/Cafeteria-talento-tech-Julian/)

## Qué se puede hacer en el sitio

| Página   | Archivo         | Qué ofrece                                                                                                                                                                          |
| -------- | --------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Inicio   | `index.html`    | Presentación, productos destacados y reseñas (generados con JavaScript), video de extracción y acceso al contacto.                                                                  |
| Menú     | `menu.html`     | Los 9 productos del catálogo, **buscador por nombre**, **filtro por categoría** y **orden** (precio ascendente, descendente y nombre A-Z). Mensaje cuando no hay resultados.        |
| Carrito  | `carrito.html`  | Productos elegidos con imagen, precio unitario, cantidad y subtotal; botones para aumentar, disminuir y quitar; vaciar carrito; total general; confirmación de pedido **simulada**. |
| Contacto | `contacto.html` | Formulario con validación de nombre, correo, motivo y mensaje. Es una **demostración**: no se envía ningún correo.                                                                  |

Además, todas las páginas comparten un menú de navegación responsive con un **contador del carrito** que se calcula con las cantidades reales.

## Requisitos del curso

| Requisito                                        | Cómo se cumple                                                                                                        | Dónde                                                      |
| ------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------- |
| Varias páginas HTML semánticas con navegación    | 4 páginas con `header`, `nav`, `main`, `section`, `footer`, `skip-link` y `aria-current`                              | `index.html`, `menu.html`, `carrito.html`, `contacto.html` |
| Estilos propios en archivos separados            | Una hoja de estilos con variables CSS                                                                                 | `static/estilos.css`                                       |
| Diseño adaptable (Flexbox o Grid, media queries) | Flexbox para tarjetas, Grid para reseñas, filtros y carrito; enfoque mobile-first                                     | `static/estilos.css`                                       |
| Contenido dinámico desde un arreglo de objetos   | Productos y reseñas son arreglos; las tarjetas, filas y opciones de los filtros se generan con JS                     | `js/productos.js`, `js/resenas.js`, `js/componentes.js`    |
| Interacción con el DOM mediante eventos          | Menú, buscador, filtros, botones de cantidad, "Agregar al carrito" (delegación de eventos), validación del formulario | `js/main.js`, `js/pagina-*.js`                             |
| Uso de `localStorage`                            | El carrito se guarda como `[{ id, cantidad }]` con `JSON.stringify()` / `JSON.parse()`                                | `js/storage.js`, `js/carrito.js`                           |
| JavaScript en archivos separados                 | Un archivo por responsabilidad, sin scripts en el HTML                                                                | carpeta `js/`                                              |
| Repositorio en GitHub con README                 | Este documento                                                                                                        | `README.md`                                                |

## Estructura del proyecto

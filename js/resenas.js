/**
 * js/resenas.js
 * ---------------------------------------------------------------------------
 * RESPONSABILIDAD: contener los datos de las reseñas de clientes.
 * Solo datos: convertir `estrellas` en "★★★☆☆" y armar el HTML es tarea del
 * código de render (etapas siguientes), no de este archivo.
 *
 * CÓMO SE CONECTA: se publica en `window.App.resenas`.
 *   App.resenas.lista  ->  arreglo de reseñas
 *
 * ORDEN DE CARGA: no depende de ningún otro script.
 *
 * Cada reseña tiene:
 *   id        number  identificador único
 *   nombre    string  "Martín S."
 *   rol       string  etiqueta bajo el nombre ("Cliente Frecuente")
 *   estrellas number  entero de 1 a 5
 *   texto     string  comentario SIN comillas (las agrega el render)
 * ---------------------------------------------------------------------------
 */
window.App = window.App || {};

(function () {
  'use strict';

  const RESENAS = Object.freeze([
    {
      id: 1,
      nombre: 'Martín S.',
      rol: 'Cliente Frecuente',
      estrellas: 5,
      texto: 'El mejor espresso de la zona. Compré el Espresso Origen para preparar en casa y la calidad del grano se nota desde la molienda.',
    },
    {
      id: 2,
      nombre: 'Lucía M.',
      rol: 'Compradora Online',
      estrellas: 5,
      texto: 'La atención en la cafetería es increíble y la calidad del Matcha no tiene comparación. La web para pedir es rapidísima.',
    },
    {
      id: 3,
      nombre: 'Javier G.',
      rol: 'Suscripción Café',
      estrellas: 5,
      texto: 'Excelente interfaz para pedir mis granos semanales. El empaque llega impecable y súper fresco.',
    },
  ].map((resena) => Object.freeze(resena)));

  window.App.resenas = Object.freeze({
    lista: RESENAS,
  });
})();
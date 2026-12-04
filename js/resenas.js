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
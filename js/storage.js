window.App = window.App || {};

(function () {
  'use strict';

  const memoria = new Map();

  function probarLocalStorage() {
    try {
      const clavePrueba = '__ga_prueba__';
      window.localStorage.setItem(clavePrueba, '1');
      window.localStorage.removeItem(clavePrueba);
      return true;
    } catch (error) {
      return false;
    }
  }

  let persistente = probarLocalStorage();

  function leer(clave, valorPorDefecto = null) {
    try {
      const texto = memoria.has(clave)
        ? memoria.get(clave)
        : persistente
          ? window.localStorage.getItem(clave)
          : null;
      if (texto === null || texto === undefined) {
        return valorPorDefecto;
      }
      return JSON.parse(texto);
    } catch (error) {
      console.warn(`[storage] No se pudo leer "${clave}". Se usa el valor por defecto.`, error);
      return valorPorDefecto;
    }
  }

  function guardar(clave, valor) {
    let texto;
    try {
      texto = JSON.stringify(valor);
    } catch (error) {
      console.warn(`[storage] El valor de "${clave}" no se puede convertir a JSON.`, error);
      return false;
    }
    if (texto === undefined) {
      return false;
    }

    if (persistente) {
      try {
        window.localStorage.setItem(clave, texto);
        memoria.delete(clave);
        return true;
      } catch (error) {
        console.warn(`[storage] No se pudo guardar "${clave}" en localStorage. Se usa memoria.`, error);
        persistente = false;
      }
    }
    memoria.set(clave, texto);
    return false;
  }

  function eliminar(clave) {
    memoria.delete(clave);
    if (persistente) {
      try {
        window.localStorage.removeItem(clave);
      } catch (error) {
        console.warn(`[storage] No se pudo eliminar "${clave}".`, error);
      }
    }
  }

  function estaPersistiendo() {
    return persistente;
  }

  window.App.storage = Object.freeze({ leer, guardar, eliminar, estaPersistiendo });
})();
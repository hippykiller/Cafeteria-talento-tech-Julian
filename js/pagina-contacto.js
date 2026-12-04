(function () {
  'use strict';

  const formulario = document.getElementById('form-contacto');
  if (!formulario) {
    return;
  }

  const estado = document.getElementById('estado-formulario');

  const EMAIL_VALIDO = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const LARGO_MINIMO_NOMBRE = 2;
  const LARGO_MINIMO_MENSAJE = 10;

  const REGLAS = {
    nombre: (valor) =>
      valor.length < LARGO_MINIMO_NOMBRE ? 'Ingresá tu nombre completo.' : '',
    email: (valor) => {
      if (valor === '') {
        return 'Ingresá tu correo electrónico.';
      }
      return EMAIL_VALIDO.test(valor) ? '' : 'Ingresá un correo válido, por ejemplo nombre@ejemplo.com.';
    },
    asunto: (valor) => (valor === '' ? 'Elegí un motivo de consulta.' : ''),
    mensaje: (valor) =>
      valor.length < LARGO_MINIMO_MENSAJE
        ? `Escribí tu mensaje (mínimo ${LARGO_MINIMO_MENSAJE} caracteres).`
        : '',
  };

  const nombresDeCampos = Object.keys(REGLAS);

  function obtenerCampo(nombre) {
    return document.getElementById(nombre);
  }

  function mostrarError(nombre, texto) {
    const campo = obtenerCampo(nombre);
    document.getElementById(`error-${nombre}`).textContent = texto;
    if (texto) {
      campo.setAttribute('aria-invalid', 'true');
    } else {
      campo.removeAttribute('aria-invalid');
    }
  }

  function validarCampo(nombre) {
    const valor = obtenerCampo(nombre).value.trim();
    const error = REGLAS[nombre](valor);
    mostrarError(nombre, error);
    return error === '';
  }

  function mostrarEstado(texto, tipo) {
    estado.textContent = texto;
    estado.className = tipo ? `estado-formulario estado-${tipo}` : 'estado-formulario';
  }

  formulario.addEventListener('submit', (evento) => {
    evento.preventDefault();

    const invalidos = nombresDeCampos.filter((nombre) => !validarCampo(nombre));

    if (invalidos.length > 0) {
      const plural = invalidos.length === 1 ? 'campo necesita' : 'campos necesitan';
      mostrarEstado(`Revisá el formulario: ${invalidos.length} ${plural} corrección.`, 'error');
      obtenerCampo(invalidos[0]).focus();
      return;
    }

    const primerNombre = obtenerCampo('nombre').value.trim().split(/\s+/)[0];
    mostrarEstado(
      `¡Gracias, ${primerNombre}! Esta es una demostración del frontend: tu mensaje no se envió a ningún correo.`,
      'exito'
    );
    formulario.reset();
    nombresDeCampos.forEach((nombre) => mostrarError(nombre, ''));
  });

  formulario.addEventListener('input', (evento) => {
    const nombre = evento.target.id;
    if (REGLAS[nombre] && evento.target.getAttribute('aria-invalid') === 'true') {
      validarCampo(nombre);
    }
  });
  formulario.addEventListener('change', (evento) => {
    const nombre = evento.target.id;
    if (REGLAS[nombre] && evento.target.getAttribute('aria-invalid') === 'true') {
      validarCampo(nombre);
    }
  });
})();
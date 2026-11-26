/* ============================================================
   filters.js — Búsqueda, filtros y orden del catálogo
   No modifica la lista original: siempre devuelve una copia.
   ============================================================ */

(function () {
  'use strict';

  /**
   * Quita acentos y convierte a minúsculas para que "musica" encuentre
   * a "Música". Es una técnica sencilla de normalización de texto.
   */
  function normalizarTexto(texto) {
    return String(texto || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase();
  }

  /** Junta todos los campos de un registro para poder buscar en ellos. */
  function textoBuscable(registro) {
    var partes = [
      registro.titulo,
      registro.categoria,
      registro.resena,
      registro.estado
    ];

    var campos = registro.campos || {};
    Object.keys(campos).forEach(function (nombre) {
      partes.push(campos[nombre]);
    });

    return normalizarTexto(partes.join(' '));
  }

  /** Devuelve los valores distintos de un campo, ordenados alfabéticamente. */
  function valoresUnicos(registros, campo) {
    var valores = {};

    registros.forEach(function (registro) {
      var valor = registro[campo];
      if (typeof valor === 'string' && valor.trim() !== '') {
        valores[valor.trim()] = true;
      }
    });

    return Object.keys(valores).sort(function (a, b) {
      return a.localeCompare(b, 'es', { sensitivity: 'base' });
    });
  }

  /**
   * Aplica búsqueda, filtros y orden.
   * filtros = { texto, tipo, categoria, calificacion, estado, orden }
   */
  function aplicar(registros, filtros) {
    var opciones = filtros || {};
    var texto = normalizarTexto(opciones.texto);
    var tipo = opciones.tipo || '';
    var categoria = opciones.categoria || '';
    var estado = opciones.estado || '';
    var calificacionMinima = opciones.calificacion === '' || opciones.calificacion === undefined
      ? null
      : Number(opciones.calificacion);

    var resultado = registros.filter(function (registro) {
      if (texto && textoBuscable(registro).indexOf(texto) === -1) {
        return false;
      }
      if (tipo && registro.tipo !== tipo) {
        return false;
      }
      if (categoria && registro.categoria !== categoria) {
        return false;
      }
      if (estado && registro.estado !== estado) {
        return false;
      }
      if (calificacionMinima !== null && registro.calificacion < calificacionMinima) {
        return false;
      }
      return true;
    });

    var partesOrden = String(opciones.orden || 'fecha-desc').split('-');
    var campoOrden = partesOrden[0];
    var direccion = partesOrden[1] === 'asc' ? 1 : -1;

    resultado.sort(function (a, b) {
      var comparacion = 0;

      if (campoOrden === 'nombre') {
        comparacion = String(a.titulo).localeCompare(String(b.titulo), 'es', { sensitivity: 'base' });
      } else if (campoOrden === 'calificacion') {
        comparacion = a.calificacion - b.calificacion;
      } else {
        var fechaA = Number(a.creadoEn) || Date.parse(a.fechaRegistro) || 0;
        var fechaB = Number(b.creadoEn) || Date.parse(b.fechaRegistro) || 0;
        comparacion = fechaA - fechaB;
      }

      // Si empatan, se ordena por nombre para que el resultado sea estable.
      if (comparacion === 0) {
        comparacion = String(a.titulo).localeCompare(String(b.titulo), 'es', { sensitivity: 'base' });
      }

      return comparacion * direccion;
    });

    return resultado;
  }

  window.FilterService = {
    normalizarTexto: normalizarTexto,
    aplicar: aplicar,
    valoresUnicos: valoresUnicos
  };
})();

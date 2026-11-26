/* ============================================================
   records.js — Definición y reglas de los registros
   Aquí se concentran los tipos de contenido, sus campos
   específicos, la validación y los cálculos del panel principal.
   ============================================================ */

(function () {
  'use strict';

  /*
   * Configuración de tipos.
   * etiquetaCategoria evita duplicar el campo "género": el campo general
   * se etiqueta de forma distinta según el tipo de registro.
   */
  var TIPOS = {
    pelicula: {
      etiqueta: 'Película',
      icono: '🎬',
      etiquetaCategoria: 'Género',
      campos: [
        { nombre: 'director', etiqueta: 'Director', tipo: 'text', requerido: true, placeholder: 'Ej. Guillermo del Toro' },
        { nombre: 'anioEstreno', etiqueta: 'Año de estreno', tipo: 'number', min: 1888, max: 2100 },
        { nombre: 'duracion', etiqueta: 'Duración', tipo: 'text', placeholder: 'Ej. 1 h 55 min' },
        { nombre: 'estado', etiqueta: 'Estado', tipo: 'select', requerido: true, opciones: ['Pendiente', 'Vista'] }
      ]
    },
    serie: {
      etiqueta: 'Serie',
      icono: '📺',
      etiquetaCategoria: 'Género',
      campos: [
        { nombre: 'plataforma', etiqueta: 'Plataforma', tipo: 'text', placeholder: 'Ej. Netflix' },
        { nombre: 'anio', etiqueta: 'Año', tipo: 'number', min: 1900, max: 2100 },
        { nombre: 'temporadas', etiqueta: 'Temporadas', tipo: 'number', min: 0, max: 100 },
        { nombre: 'estado', etiqueta: 'Estado', tipo: 'select', requerido: true, opciones: ['Pendiente', 'Viendo', 'Terminada'] }
      ]
    },
    cancion: {
      etiqueta: 'Canción',
      icono: '🎵',
      etiquetaCategoria: 'Género musical',
      campos: [
        { nombre: 'artista', etiqueta: 'Artista', tipo: 'text', requerido: true, placeholder: 'Ej. Los Cafres' },
        { nombre: 'albumPertenece', etiqueta: 'Álbum al que pertenece', tipo: 'text', placeholder: 'Ej. Sueños' }
      ]
    },
    album: {
      etiqueta: 'Álbum',
      icono: '💿',
      etiquetaCategoria: 'Género musical',
      campos: [
        { nombre: 'artista', etiqueta: 'Artista', tipo: 'text', requerido: true, placeholder: 'Ej. Soda Stereo' },
        { nombre: 'anioLanzamiento', etiqueta: 'Año de lanzamiento', tipo: 'number', min: 1900, max: 2100 },
        { nombre: 'numeroCanciones', etiqueta: 'Número de canciones', tipo: 'number', min: 0, max: 500 }
      ]
    },
    ropa: {
      etiqueta: 'Ropa',
      icono: '👕',
      etiquetaCategoria: 'Categoría',
      campos: [
        { nombre: 'prenda', etiqueta: 'Prenda', tipo: 'text', requerido: true, placeholder: 'Ej. Campera' },
        { nombre: 'marca', etiqueta: 'Marca', tipo: 'text' },
        { nombre: 'color', etiqueta: 'Color', tipo: 'text' },
        { nombre: 'talla', etiqueta: 'Talla', tipo: 'text', placeholder: 'Ej. M' },
        { nombre: 'estado', etiqueta: 'Estado', tipo: 'select', requerido: true, opciones: ['En lista de deseos', 'Adquirida', 'Utilizada'] }
      ]
    },
    otro: {
      etiqueta: 'Otro',
      icono: '✦',
      etiquetaCategoria: 'Categoría',
      campos: [
        { nombre: 'estado', etiqueta: 'Estado', tipo: 'select', opciones: ['Pendiente', 'En proceso', 'Terminado'] }
      ]
    }
  };

  /** Fecha de hoy en formato AAAA-MM-DD usando la hora local. */
  function fechaHoy() {
    var hoy = new Date();
    var anio = hoy.getFullYear();
    var mes = String(hoy.getMonth() + 1).padStart(2, '0');
    var dia = String(hoy.getDate()).padStart(2, '0');
    return anio + '-' + mes + '-' + dia;
  }

  /** Genera un identificador único para cada registro. */
  function generarId() {
    if (window.crypto && typeof window.crypto.randomUUID === 'function') {
      return window.crypto.randomUUID();
    }
    return 'reg-' + Date.now() + '-' + Math.random().toString(36).slice(2, 8);
  }

  /** Asegura que la calificación sea un número entero entre 0 y 5. */
  function normalizarCalificacion(valor) {
    var numero = Number(valor);
    if (!Number.isFinite(numero)) {
      return 0;
    }
    numero = Math.round(numero);
    return Math.min(5, Math.max(0, numero));
  }

  /** Crea un registro nuevo a partir de los datos del formulario. */
  function crear(datos) {
    var tipo = TIPOS[datos.tipo] ? datos.tipo : 'otro';
    var campos = {};

    TIPOS[tipo].campos.forEach(function (campo) {
      var valor = datos[campo.nombre];
      campos[campo.nombre] = valor === undefined || valor === null ? '' : String(valor).trim();
    });

    return {
      id: generarId(),
      titulo: String(datos.titulo || '').trim(),
      tipo: tipo,
      categoria: String(datos.categoria || '').trim(),
      calificacion: normalizarCalificacion(datos.calificacion),
      resena: String(datos.resena || '').trim(),
      fechaRegistro: datos.fechaRegistro || fechaHoy(),
      imagen: typeof datos.imagen === 'string' ? datos.imagen : '',
      estado: String(datos.estado || '').trim(),
      campos: campos,
      creadoEn: Date.now()
    };
  }

  /** Devuelve un registro por su id, o null si no existe. */
  function obtenerPorId(registros, id) {
    for (var i = 0; i < registros.length; i += 1) {
      if (registros[i].id === id) {
        return registros[i];
      }
    }
    return null;
  }

  /** Reemplaza un registro existente conservando su id y fecha de creación. */
  function actualizar(registros, id, datos) {
    var anterior = obtenerPorId(registros, id);
    if (!anterior) {
      return registros;
    }

    var actualizado = crear(datos);
    actualizado.id = anterior.id;
    actualizado.creadoEn = anterior.creadoEn || Date.now();

    return registros.map(function (registro) {
      return registro.id === id ? actualizado : registro;
    });
  }

  /** Elimina un registro por id. */
  function eliminar(registros, id) {
    return registros.filter(function (registro) {
      return registro.id !== id;
    });
  }

  /**
   * Valida un registro. Devuelve una lista de problemas (vacía = válido).
   * Se usa tanto al importar JSON como al cargar datos guardados.
   */
  function validarRegistro(registro) {
    var errores = [];

    if (!registro || typeof registro !== 'object' || Array.isArray(registro)) {
      return ['Debe ser un objeto.'];
    }

    if (typeof registro.titulo !== 'string' || registro.titulo.trim() === '') {
      errores.push('Falta el título.');
    }

    if (!TIPOS[registro.tipo]) {
      errores.push('El tipo no es válido.');
    }

    var calificacion = Number(registro.calificacion);
    if (!Number.isFinite(calificacion) || calificacion < 0 || calificacion > 5) {
      errores.push('La calificación debe estar entre 0 y 5.');
    }

    if (typeof registro.resena !== 'string') {
      errores.push('La reseña debe ser texto.');
    }

    if (typeof registro.categoria !== 'string') {
      errores.push('La categoría debe ser texto.');
    }

    if (typeof registro.fechaRegistro !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(registro.fechaRegistro)) {
      errores.push('La fecha de registro no es válida.');
    }

    if (typeof registro.imagen !== 'string') {
      errores.push('La imagen debe ser texto.');
    }

    if (typeof registro.estado !== 'string') {
      errores.push('El estado debe ser texto.');
    }

    if (!registro.campos || typeof registro.campos !== 'object' || Array.isArray(registro.campos)) {
      errores.push('Los campos adicionales no son válidos.');
    }

    return errores;
  }

  /**
   * Normaliza una lista importada: completa valores por defecto, evita ids
   * repetidos y asegura que cada registro tenga la forma esperada.
   */
  function prepararImportados(registros) {
    var idsUsados = {};

    return registros.map(function (registro) {
      var copia = Object.assign({}, registro);
      copia.campos = Object.assign({}, registro.campos || {});
      copia.titulo = String(registro.titulo || '').trim();
      copia.categoria = String(registro.categoria || '');
      copia.resena = String(registro.resena || '');
      copia.imagen = typeof registro.imagen === 'string' ? registro.imagen : '';
      copia.estado = typeof registro.estado === 'string' ? registro.estado : '';
      copia.calificacion = normalizarCalificacion(registro.calificacion);
      copia.tipo = TIPOS[registro.tipo] ? registro.tipo : 'otro';

      if (!copia.id || idsUsados[copia.id]) {
        copia.id = generarId();
      }
      idsUsados[copia.id] = true;

      if (!copia.creadoEn) {
        copia.creadoEn = Date.parse(copia.fechaRegistro) || Date.now();
      }

      return copia;
    });
  }

  /** Cálculos mostrados en el panel principal. */
  function estadisticas(registros) {
    var conteos = {
      total: registros.length,
      pelicula: 0,
      serie: 0,
      cancion: 0,
      album: 0,
      ropa: 0,
      otro: 0,
      sinCalificar: 0,
      promedio: null
    };

    var sumaCalificaciones = 0;
    var cantidadCalificados = 0;

    registros.forEach(function (registro) {
      if (conteos[registro.tipo] !== undefined) {
        conteos[registro.tipo] += 1;
      }

      if (registro.calificacion > 0) {
        sumaCalificaciones += registro.calificacion;
        cantidadCalificados += 1;
      } else {
        conteos.sinCalificar += 1;
      }
    });

    if (cantidadCalificados > 0) {
      conteos.promedio = (sumaCalificaciones / cantidadCalificados).toFixed(1);
    }

    return conteos;
  }

  /** Registros ordenados por fecha de creación, de más reciente a más antiguo. */
  function recientes(registros, cantidad) {
    return registros.slice().sort(function (a, b) {
      var fechaA = Number(a.creadoEn) || Date.parse(a.fechaRegistro) || 0;
      var fechaB = Number(b.creadoEn) || Date.parse(b.fechaRegistro) || 0;
      return fechaB - fechaA;
    }).slice(0, cantidad);
  }

  /** Representación visual de la calificación: ★★★☆☆ */
  function formatearEstrellas(calificacion) {
    var cantidad = normalizarCalificacion(calificacion);
    return '★'.repeat(cantidad) + '☆'.repeat(5 - cantidad);
  }

  window.RecordService = {
    TIPOS: TIPOS,
    crear: crear,
    actualizar: actualizar,
    eliminar: eliminar,
    obtenerPorId: obtenerPorId,
    validarRegistro: validarRegistro,
    prepararImportados: prepararImportados,
    estadisticas: estadisticas,
    recientes: recientes,
    formatearEstrellas: formatearEstrellas,
    fechaHoy: fechaHoy,
    normalizarCalificacion: normalizarCalificacion
  };
})();

/* ============================================================
   app.js — Interfaz y coordinación de la aplicación
   Conecta el HTML con los módulos storage.js, records.js y filters.js.
   ============================================================ */

(function () {
  'use strict';

  var Storage = window.StorageService;
  var Records = window.RecordService;
  var Filters = window.FilterService;

  // Estado de la aplicación en memoria. Se sincroniza con localStorage.
  var registros = [];
  var editandoId = null;
  var calificacionActual = 0;
  var imagenActual = '';
  var idDetalle = null;
  var temporizadorMensaje = null;

  /** Atajo para obtener un elemento por su id. */
  function $(id) {
    return document.getElementById(id);
  }

  document.addEventListener('DOMContentLoaded', inicializar);

  function inicializar() {
    var guardados = Storage.cargar();
    var validos = guardados.filter(function (registro) {
      return Records.validarRegistro(registro).length === 0;
    });

    if (validos.length !== guardados.length) {
      console.warn('Se omitieron registros guardados que no tenían el formato esperado.');
    }

    registros = Records.prepararImportados(validos);

    enlazarEventos();
    limpiarFormulario();
    renderizarTodo();
  }

  /* -------------------- Eventos -------------------- */

  function enlazarEventos() {
    document.querySelectorAll('[data-vista]').forEach(function (boton) {
      boton.addEventListener('click', function () {
        var vista = boton.getAttribute('data-vista');
        if (vista === 'formulario') {
          limpiarFormulario();
        }
        mostrarVista(vista);
      });
    });

    $('btn-ir-agregar').addEventListener('click', function () {
      limpiarFormulario();
      mostrarVista('formulario');
    });

    $('formulario-registro').addEventListener('submit', manejarEnvio);
    $('campo-tipo').addEventListener('change', renderizarCamposEspecificos);

    $('botones-estrellas').addEventListener('click', function (evento) {
      var boton = evento.target.closest('[data-estrellas]');
      if (!boton) {
        return;
      }
      var valor = Number(boton.getAttribute('data-estrellas'));
      // Volver a pulsar la misma estrella permite dejar la calificación en 0.
      calificacionActual = calificacionActual === valor ? 0 : valor;
      actualizarSelectorEstrellas();
    });

    $('btn-cero-estrellas').addEventListener('click', function () {
      calificacionActual = 0;
      actualizarSelectorEstrellas();
    });

    $('btn-quitar-imagen').addEventListener('click', quitarImagen);
    $('campo-imagen').addEventListener('change', manejarImagen);

    ['filtro-buscar', 'filtro-tipo', 'filtro-categoria', 'filtro-calificacion', 'filtro-estado', 'filtro-orden'].forEach(function (id) {
      $(id).addEventListener('input', renderizarCatalogo);
      $(id).addEventListener('change', renderizarCatalogo);
    });

    $('btn-limpiar-filtros').addEventListener('click', function () {
      $('filtro-buscar').value = '';
      $('filtro-tipo').value = '';
      $('filtro-categoria').value = '';
      $('filtro-calificacion').value = '';
      $('filtro-estado').value = '';
      $('filtro-orden').value = 'fecha-desc';
      renderizarCatalogo();
    });

    $('btn-cancelar-edicion').addEventListener('click', function () {
      limpiarFormulario();
      mostrarVista('catalogo');
    });

    // Delegación: las tarjetas se crean dinámicamente, pero el contenedor no.
    $('lista-registros').addEventListener('click', manejarAccionTarjeta);
    $('lista-recientes').addEventListener('click', manejarAccionTarjeta);

    $('btn-detalle-editar').addEventListener('click', function () {
      var registro = Records.obtenerPorId(registros, idDetalle);
      if (registro) {
        cargarFormulario(registro);
      }
    });

    $('btn-detalle-volver').addEventListener('click', function () {
      mostrarVista('catalogo');
    });

    $('btn-exportar').addEventListener('click', manejarExportacion);
    $('btn-importar').addEventListener('click', function () {
      $('input-importar').click();
    });
    $('input-importar').addEventListener('change', manejarImportacion);
  }

  /** Muestra una sección y marca su botón de navegación como activo. */
  function mostrarVista(nombre) {
    document.querySelectorAll('.vista').forEach(function (seccion) {
      seccion.classList.toggle('activa', seccion.id === 'vista-' + nombre);
    });

    document.querySelectorAll('.nav-boton').forEach(function (boton) {
      boton.classList.toggle('activo', boton.getAttribute('data-vista') === nombre);
    });

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /* -------------------- Renderizado -------------------- */

  function renderizarTodo() {
    renderizarInicio();
    renderizarCatalogo();
  }

  function renderizarInicio() {
    var datos = Records.estadisticas(registros);

    $('stat-total').textContent = datos.total;
    $('stat-peliculas').textContent = datos.pelicula;
    $('stat-series').textContent = datos.serie;
    $('stat-canciones').textContent = datos.cancion;
    $('stat-albumes').textContent = datos.album;
    $('stat-ropa').textContent = datos.ropa;
    $('stat-promedio').textContent = datos.promedio === null ? '—' : datos.promedio;
    $('stat-sin-calificar').textContent = datos.sinCalificar + ' sin calificar';

    var recientes = Records.recientes(registros, 4);
    $('lista-recientes').innerHTML = recientes.length > 0
      ? recientes.map(plantillaTarjeta).join('')
      : '<p class="estado-vacio">Todavía no hay registros. Pulsa «Nuevo registro» para agregar el primero.</p>';
  }

  function renderizarCatalogo() {
    actualizarOpciones('filtro-categoria', Filters.valoresUnicos(registros, 'categoria'), 'Todas');
    actualizarOpciones('filtro-estado', Filters.valoresUnicos(registros, 'estado'), 'Todos los estados');

    var visibles = Filters.aplicar(registros, {
      texto: $('filtro-buscar').value.trim(),
      tipo: $('filtro-tipo').value,
      categoria: $('filtro-categoria').value,
      calificacion: $('filtro-calificacion').value,
      estado: $('filtro-estado').value,
      orden: $('filtro-orden').value
    });

    $('resultados-contador').textContent = visibles.length +
      (visibles.length === 1 ? ' registro encontrado' : ' registros encontrados');

    $('lista-registros').innerHTML = visibles.length > 0
      ? visibles.map(plantillaTarjeta).join('')
      : '<p class="estado-vacio">No hay registros que coincidan con los filtros.</p>';
  }

  /** Reconstruye un <select> conservando la opción elegida si sigue existiendo. */
  function actualizarOpciones(id, valores, textoPorDefecto) {
    var seleccionActual = $(id).value;
    var opciones = '<option value="">' + escapeHTML(textoPorDefecto) + '</option>';

    valores.forEach(function (valor) {
      opciones += '<option value="' + escapeHTML(valor) + '">' + escapeHTML(valor) + '</option>';
    });

    $(id).innerHTML = opciones;

    if (valores.indexOf(seleccionActual) !== -1) {
      $(id).value = seleccionActual;
    }
  }

  /** HTML de una tarjeta del catálogo o del panel principal. */
  function plantillaTarjeta(registro) {
    var config = Records.TIPOS[registro.tipo] || Records.TIPOS.otro;
    var idSeguro = escapeHTML(registro.id);

    var imagen = registro.imagen
      ? '<img src="' + escapeHTML(registro.imagen) + '" alt="Portada de ' + escapeHTML(registro.titulo) + '">'
      : '<span class="tarjeta-icono" aria-hidden="true">' + config.icono + '</span>';

    var estado = registro.estado
      ? '<span class="etiqueta-estado">' + escapeHTML(registro.estado) + '</span>'
      : '';

    var categoria = registro.categoria
      ? '<span class="tarjeta-categoria">' + escapeHTML(registro.categoria) + '</span>'
      : '';

    var resena = registro.resena || 'Sin reseña todavía.';
    if (resena.length > 120) {
      resena = resena.slice(0, 120) + '…';
    }

    return '' +
      '<article class="tarjeta">' +
        '<div class="tarjeta-imagen">' + imagen + '</div>' +
        '<div class="tarjeta-cuerpo">' +
          '<div class="tarjeta-meta">' +
            '<span class="etiqueta-tipo">' + escapeHTML(config.etiqueta) + '</span>' + estado +
          '</div>' +
          '<h3 class="tarjeta-titulo">' + escapeHTML(registro.titulo) + '</h3>' + categoria +
          '<span class="estrellas-estaticas" aria-label="' + registro.calificacion + ' de 5 estrellas">' +
            escapeHTML(Records.formatearEstrellas(registro.calificacion)) +
          '</span>' +
          '<p class="resena-resumen">' + escapeHTML(resena) + '</p>' +
        '</div>' +
        '<div class="tarjeta-acciones">' +
          '<button type="button" class="boton-secundario boton-pequeno" data-accion="ver" data-id="' + idSeguro + '">Ver</button>' +
          '<button type="button" class="boton-acento boton-pequeno" data-accion="editar" data-id="' + idSeguro + '">Editar</button>' +
          '<button type="button" class="boton-peligro boton-pequeno" data-accion="eliminar" data-id="' + idSeguro + '">Eliminar</button>' +
        '</div>' +
      '</article>';
  }

  /** Detalle completo de un registro. */
  function verDetalle(id) {
    var registro = Records.obtenerPorId(registros, id);
    if (!registro) {
      return;
    }

    idDetalle = id;
    var config = Records.TIPOS[registro.tipo] || Records.TIPOS.otro;

    var imagen = registro.imagen
      ? '<img class="detalle-imagen" src="' + escapeHTML(registro.imagen) + '" alt="Portada de ' + escapeHTML(registro.titulo) + '">'
      : '<div class="detalle-imagen detalle-imagen-vacia" aria-hidden="true">' + config.icono + '</div>';

    var filas = [
      ['Tipo', config.etiqueta],
      [config.etiquetaCategoria, registro.categoria || '—'],
      ['Fecha de registro', registro.fechaRegistro],
      ['Estado', registro.estado || '—'],
      ['Calificación', Records.formatearEstrellas(registro.calificacion) + ' (' + registro.calificacion + ' de 5)']
    ];

    config.campos.forEach(function (campo) {
      var valor = registro.campos[campo.nombre];
      if (valor) {
        filas.push([campo.etiqueta, valor]);
      }
    });

    var lista = filas.map(function (fila) {
      return '<div><dt>' + escapeHTML(fila[0]) + '</dt><dd>' + escapeHTML(fila[1]) + '</dd></div>';
    }).join('');

    $('detalle-contenido').innerHTML = '' +
      '<div class="detalle-cabecera">' +
        imagen +
        '<div>' +
          '<span class="etiqueta-tipo">' + escapeHTML(config.etiqueta) + '</span>' +
          '<h3>' + escapeHTML(registro.titulo) + '</h3>' +
        '</div>' +
      '</div>' +
      '<dl class="detalle-lista">' + lista + '</dl>' +
      '<div class="detalle-resena">' +
        '<strong>Mi reseña</strong>' +
        '<p>' + escapeHTML(registro.resena || 'Sin reseña todavía.') + '</p>' +
      '</div>';

    mostrarVista('detalle');
  }

  /** Acciones de los botones dentro de las tarjetas. */
  function manejarAccionTarjeta(evento) {
    var boton = evento.target.closest('[data-accion]');
    if (!boton) {
      return;
    }

    var id = boton.getAttribute('data-id');
    var accion = boton.getAttribute('data-accion');
    var registro = Records.obtenerPorId(registros, id);

    if (!registro) {
      return;
    }

    if (accion === 'ver') {
      verDetalle(id);
      return;
    }

    if (accion === 'editar') {
      cargarFormulario(registro);
      return;
    }

    if (accion === 'eliminar') {
      var confirmado = window.confirm('¿Eliminar "' + registro.titulo + '"? Esta acción no se puede deshacer.');
      if (!confirmado) {
        return;
      }

      var anterior = registros;
      registros = Records.eliminar(registros, id);
      if (persistir(anterior)) {
        if (idDetalle === id) {
          mostrarVista('catalogo');
        }
        renderizarTodo();
        mostrarMensaje('Registro eliminado.');
      }
    }
  }

  /* -------------------- Formulario -------------------- */

  /** Campos adicionales según el tipo elegido. */
  function renderizarCamposEspecificos() {
    var tipo = $('campo-tipo').value;
    var config = Records.TIPOS[tipo] || Records.TIPOS.otro;

    $('etiqueta-categoria').textContent = config.etiquetaCategoria;
    $('campo-categoria').placeholder = 'Ej. ' + config.etiquetaCategoria;

    var html = config.campos.map(function (campo) {
      var id = 'campo-' + campo.nombre;
      var obligatorio = campo.requerido ? ' <span class="obligatorio">*</span>' : '';
      var atributos = '';

      if (campo.tipo === 'number') {
        if (campo.min !== undefined) {
          atributos += ' min="' + campo.min + '"';
        }
        if (campo.max !== undefined) {
          atributos += ' max="' + campo.max + '"';
        }
      }
      if (campo.placeholder) {
        atributos += ' placeholder="' + escapeHTML(campo.placeholder) + '"';
      }

      var control;
      if (campo.tipo === 'select') {
        control = '<select id="' + id + '">' + campo.opciones.map(function (opcion) {
          return '<option value="' + escapeHTML(opcion) + '">' + escapeHTML(opcion) + '</option>';
        }).join('') + '</select>';
      } else {
        var tipoInput = campo.tipo === 'number' ? 'number' : 'text';
        control = '<input type="' + tipoInput + '" id="' + id + '"' + atributos + '>';
      }

      return '<div class="campo"><label for="' + id + '">' + escapeHTML(campo.etiqueta) +
        obligatorio + '</label>' + control + '</div>';
    }).join('');

    $('campos-especificos').innerHTML = html;
  }

  /** Lee los campos dinámicos y devuelve un objeto de datos. */
  function leerCamposEspecificos() {
    var tipo = $('campo-tipo').value;
    var config = Records.TIPOS[tipo] || Records.TIPOS.otro;
    var datos = {};

    config.campos.forEach(function (campo) {
      var elemento = $('campo-' + campo.nombre);
      datos[campo.nombre] = elemento ? elemento.value.trim() : '';
    });

    datos.estado = datos.estado || '';
    return datos;
  }

  /** Pinta las cinco estrellas del formulario. */
  function actualizarSelectorEstrellas() {
    var html = '';

    for (var i = 1; i <= 5; i += 1) {
      var clase = 'boton-estrella' + (i <= calificacionActual ? ' activa' : '');
      html += '<button type="button" class="' + clase + '" data-estrellas="' + i +
        '" aria-label="Calificar con ' + i + ' estrella(s)">★</button>';
    }

    $('botones-estrellas').innerHTML = html;
    $('calificacion-texto').textContent = calificacionActual === 0
      ? 'Sin calificación (0 estrellas)'
      : calificacionActual + ' de 5 estrellas';
  }

  /** Prepara el formulario para editar un registro existente. */
  function cargarFormulario(registro) {
    editandoId = registro.id;

    $('form-titulo').textContent = 'Editar registro';
    $('form-subtitulo').textContent = 'Modifica los datos y guarda los cambios.';
    $('btn-guardar').textContent = 'Guardar cambios';
    $('btn-cancelar-edicion').hidden = false;

    $('campo-titulo').value = registro.titulo;
    $('campo-tipo').value = registro.tipo;
    $('campo-categoria').value = registro.categoria;
    $('campo-fecha').value = registro.fechaRegistro;
    $('campo-resena').value = registro.resena;

    calificacionActual = registro.calificacion;
    imagenActual = registro.imagen || '';

    renderizarCamposEspecificos();

    var config = Records.TIPOS[registro.tipo] || Records.TIPOS.otro;
    config.campos.forEach(function (campo) {
      var elemento = $('campo-' + campo.nombre);
      if (elemento) {
        elemento.value = registro.campos[campo.nombre] || '';
      }
    });

    actualizarSelectorEstrellas();
    actualizarVistaPrevia();
    $('error-formulario').hidden = true;
    mostrarVista('formulario');
  }

  /** Deja el formulario listo para un registro nuevo. */
  function limpiarFormulario() {
    $('formulario-registro').reset();
    editandoId = null;
    calificacionActual = 0;
    imagenActual = '';

    $('campo-tipo').value = 'pelicula';
    $('campo-fecha').value = Records.fechaHoy();

    $('form-titulo').textContent = 'Nuevo registro';
    $('form-subtitulo').textContent = 'Completa los datos para guardar un elemento en tu catálogo.';
    $('btn-guardar').textContent = 'Guardar registro';
    $('btn-cancelar-edicion').hidden = true;
    $('error-formulario').hidden = true;

    renderizarCamposEspecificos();
    actualizarSelectorEstrellas();
    actualizarVistaPrevia();
  }

  /** Validaciones visibles antes de guardar. */
  function validarFormulario() {
    var errores = [];

    if ($('campo-titulo').value.trim() === '') {
      errores.push('Escribe un nombre o título.');
    }
    if ($('campo-fecha').value === '') {
      errores.push('Selecciona la fecha de registro.');
    }

    var tipo = $('campo-tipo').value;
    var config = Records.TIPOS[tipo] || Records.TIPOS.otro;

    config.campos.forEach(function (campo) {
      if (!campo.requerido) {
        return;
      }
      var elemento = $('campo-' + campo.nombre);
      if (!elemento || elemento.value.trim() === '') {
        errores.push('Completa el campo ' + campo.etiqueta.toLowerCase() + '.');
      }
    });

    return errores;
  }

  /** Guarda un registro nuevo o actualiza el que se estaba editando. */
  function manejarEnvio(evento) {
    evento.preventDefault();

    var errores = validarFormulario();
    if (errores.length > 0) {
      $('error-formulario').textContent = errores.join(' ');
      $('error-formulario').hidden = false;
      return;
    }

    var datos = {
      titulo: $('campo-titulo').value,
      tipo: $('campo-tipo').value,
      categoria: $('campo-categoria').value,
      fechaRegistro: $('campo-fecha').value,
      resena: $('campo-resena').value,
      calificacion: calificacionActual,
      imagen: imagenActual
    };

    Object.assign(datos, leerCamposEspecificos());

    var eraEdicion = editandoId !== null;
    var anterior = registros;

    if (eraEdicion) {
      registros = Records.actualizar(registros, editandoId, datos);
    } else {
      registros = registros.concat([Records.crear(datos)]);
    }

    if (!persistir(anterior)) {
      return;
    }

    limpiarFormulario();
    renderizarTodo();
    mostrarVista('catalogo');
    mostrarMensaje(eraEdicion ? 'Registro actualizado correctamente.' : 'Registro guardado correctamente.');
  }

  /* -------------------- Imágenes -------------------- */

  /**
   * Reduce el tamaño de una imagen antes de guardarla.
   * localStorage tiene un límite de espacio (aprox. 5 MB), por eso
   * conviene no guardar fotografías originales muy grandes.
   */
  function redimensionarImagen(archivo, anchoMaximo) {
    var limite = anchoMaximo || 900;

    return new Promise(function (resolve, reject) {
      var lector = new FileReader();

      lector.onload = function () {
        var imagen = new Image();

        imagen.onload = function () {
          var escala = Math.min(1, limite / imagen.width);
          var lienzo = document.createElement('canvas');
          lienzo.width = Math.round(imagen.width * escala);
          lienzo.height = Math.round(imagen.height * escala);

          var contexto = lienzo.getContext('2d');
          contexto.drawImage(imagen, 0, 0, lienzo.width, lienzo.height);

          // JPEG con calidad 0.8: buen equilibrio entre calidad y tamaño.
          resolve(lienzo.toDataURL('image/jpeg', 0.8));
        };

        imagen.onerror = function () {
          reject(new Error('No se pudo abrir la imagen seleccionada.'));
        };

        imagen.src = lector.result;
      };

      lector.onerror = function () {
        reject(new Error('No se pudo leer la imagen seleccionada.'));
      };

      lector.readAsDataURL(archivo);
    });
  }

  function manejarImagen(evento) {
    var archivo = evento.target.files[0];
    if (!archivo) {
      return;
    }

    if (!archivo.type.startsWith('image/')) {
      mostrarMensaje('Selecciona un archivo de imagen.', 'error');
      return;
    }

    redimensionarImagen(archivo).then(function (datosImagen) {
      imagenActual = datosImagen;
      actualizarVistaPrevia();
      mostrarMensaje('Imagen lista. No olvides guardar el registro.');
    }).catch(function (error) {
      mostrarMensaje(error.message, 'error');
    });
  }

  function actualizarVistaPrevia() {
    var vistaPrevia = $('vista-previa-imagen');

    if (imagenActual) {
      vistaPrevia.src = imagenActual;
      vistaPrevia.hidden = false;
      $('btn-quitar-imagen').hidden = false;
    } else {
      vistaPrevia.removeAttribute('src');
      vistaPrevia.hidden = true;
      $('btn-quitar-imagen').hidden = true;
    }
  }

  function quitarImagen() {
    imagenActual = '';
    $('campo-imagen').value = '';
    actualizarVistaPrevia();
  }

  /* -------------------- Persistencia y respaldo -------------------- */

  function guardarCambios() {
    try {
      Storage.guardar(registros);
      return true;
    } catch (error) {
      console.error('Error al guardar en localStorage:', error);
      mostrarMensaje(
        'No se pudo guardar. El navegador puede estar sin espacio; prueba con imágenes más pequeñas o exporta una copia.',
        'error'
      );
      return false;
    }
  }

  /** Si falla el guardado, devuelve la lista a su estado anterior. */
  function persistir(estadoAnterior) {
    if (!guardarCambios()) {
      registros = estadoAnterior;
      return false;
    }
    return true;
  }

  function manejarExportacion() {
    if (registros.length === 0) {
      mostrarMensaje('Todavía no hay registros para exportar.', 'error');
      return;
    }

    var nombre = Storage.exportarJSON(registros);
    mostrarMensaje('Archivo descargado: ' + nombre);
  }

  function manejarImportacion(evento) {
    var archivo = evento.target.files[0];
    evento.target.value = '';

    if (!archivo) {
      return;
    }

    Storage.importarJSON(archivo).then(function (datos) {
      var lista = Records.prepararImportados(datos);
      var palabras = function (cantidad, singular, plural) {
        return cantidad + ' ' + (cantidad === 1 ? singular : plural);
      };
      var confirmado = window.confirm(
        'Se reemplazarán tus ' + palabras(registros.length, 'registro', 'registros') +
        ' actuales por ' + palabras(lista.length, 'registro importado', 'registros importados') +
        '. ¿Continuar?'
      );

      if (!confirmado) {
        return;
      }

      var anterior = registros;
      registros = lista;

      if (!persistir(anterior)) {
        return;
      }

      limpiarFormulario();
      renderizarTodo();
      mostrarVista('inicio');
      mostrarMensaje((lista.length === 1 ? 'Se importó ' : 'Se importaron ') +
        palabras(lista.length, 'registro', 'registros') + ' correctamente.');
    }).catch(function (error) {
      mostrarMensaje(error.message, 'error');
    });
  }

  /* -------------------- Utilidades -------------------- */

  /** Evita que el texto del usuario se interprete como HTML. */
  function escapeHTML(texto) {
    return String(texto === undefined || texto === null ? '' : texto)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /** Mensaje temporal visible en la esquina inferior derecha. */
  function mostrarMensaje(texto, tipo) {
    var caja = $('mensaje-estado');
    caja.textContent = texto;
    caja.className = 'mensaje-estado' + (tipo === 'error' ? ' error' : '');
    caja.hidden = false;

    window.clearTimeout(temporizadorMensaje);
    temporizadorMensaje = window.setTimeout(function () {
      caja.hidden = true;
    }, 4500);
  }
})();

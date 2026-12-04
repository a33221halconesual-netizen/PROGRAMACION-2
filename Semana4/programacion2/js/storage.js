/* ============================================================
   storage.js — Guardado, recuperación, exportación e importación
   Usa localStorage del navegador. No conecta con MySQL ni escribe
   directamente un archivo del equipo: la descarga se genera en el
   navegador cuando el usuario pulsa "Exportar".
   ============================================================ */

(function () {
  'use strict';

  // Clave única bajo la cual se guarda toda la colección.
  var CLAVE_ALMACENAMIENTO = 'mis_registros_webapp_v1';

  /**
   * Lee los registros guardados. Si no hay nada devuelve una lista vacía.
   * Si el contenido está dañado, avisa en consola y devuelve una lista vacía.
   */
  function cargar() {
    var contenido = localStorage.getItem(CLAVE_ALMACENAMIENTO);

    if (!contenido) {
      return [];
    }

    try {
      var datos = JSON.parse(contenido);
      return Array.isArray(datos) ? datos : [];
    } catch (error) {
      console.warn('No se pudo leer el almacenamiento local.', error);
      return [];
    }
  }

  /**
   * Guarda la lista completa convertida a JSON (serialización).
   * Puede fallar si el navegador se queda sin espacio: por eso se lanza
   * el error hacia app.js para mostrar un mensaje comprensible.
   */
  function guardar(registros) {
    localStorage.setItem(CLAVE_ALMACENAMIENTO, JSON.stringify(registros));
  }

  /**
   * Descarga los registros como archivo JSON.
   * Blob = "archivo en memoria"; URL.createObjectURL crea una dirección
   * temporal para que el navegador pueda descargarlo sin subirlo a internet.
   */
  function exportarJSON(registros) {
    var fecha = new Date().toISOString().slice(0, 10);
    var nombreArchivo = 'mis-registros-' + fecha + '.json';
    var contenido = JSON.stringify(registros, null, 2);
    var blob = new Blob([contenido], { type: 'application/json' });
    var urlTemporal = URL.createObjectURL(blob);

    var enlace = document.createElement('a');
    enlace.href = urlTemporal;
    enlace.download = nombreArchivo;
    document.body.appendChild(enlace);
    enlace.click();
    enlace.remove();

    // Liberamos la dirección temporal después de la descarga.
    setTimeout(function () {
      URL.revokeObjectURL(urlTemporal);
    }, 1000);

    return nombreArchivo;
  }

  /**
   * Lee un archivo JSON elegido por el usuario y valida su contenido.
   * Devuelve una Promesa: resolve(listaDeRegistros) o reject(Error).
   */
  function importarJSON(archivo) {
    return new Promise(function (resolve, reject) {
      if (!archivo) {
        reject(new Error('No se seleccionó ningún archivo.'));
        return;
      }

      var lector = new FileReader();

      lector.onload = function () {
        var datos;

        try {
          datos = JSON.parse(lector.result);
        } catch (error) {
          reject(new Error('El archivo no contiene JSON válido.'));
          return;
        }

        if (!Array.isArray(datos)) {
          reject(new Error('El JSON debe contener una lista de registros.'));
          return;
        }

        var problemas = [];

        datos.forEach(function (registro, indice) {
          var errores = window.RecordService.validarRegistro(registro);
          if (errores.length > 0) {
            problemas.push('Registro ' + (indice + 1) + ': ' + errores.join('; '));
          }
        });

        if (problemas.length > 0) {
          var detalle = problemas.slice(0, 5).join('\n');
          if (problemas.length > 5) {
            detalle += '\nY ' + (problemas.length - 5) + ' registro(s) más.';
          }
          reject(new Error('El archivo no es válido:\n' + detalle));
          return;
        }

        resolve(datos);
      };

      lector.onerror = function () {
        reject(new Error('No se pudo leer el archivo seleccionado.'));
      };

      lector.readAsText(archivo);
    });
  }

  // Exponemos las funciones para que app.js pueda usarlas.
  window.StorageService = {
    CLAVE_ALMACENAMIENTO: CLAVE_ALMACENAMIENTO,
    cargar: cargar,
    guardar: guardar,
    exportarJSON: exportarJSON,
    importarJSON: importarJSON
  };
})();

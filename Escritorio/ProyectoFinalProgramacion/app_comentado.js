// Activa el modo estricto de JavaScript para ayudar a detectar errores.
"use strict";

// Funcion principal: contiene los datos, funciones y eventos de la tienda.
function iniciar() {

    // Arreglo de objetos con los datos de los 12 productos disponibles.
    const productos = [
        { id: 1, nombre: "iPhone 15 Pro", categoria: "Apple", precio: 18999, stock: 5, imagen: "imagenes/iphone15pro.png" },
        { id: 2, nombre: "iPhone 14", categoria: "Apple", precio: 12999, stock: 8, imagen: "imagenes/iphone14.png" },
        { id: 3, nombre: "iPhone 16 Pro Max", categoria: "Apple", precio: 24999, stock: 3, imagen: "imagenes/iphone16promax.png" },
        { id: 4, nombre: "iPhone 13", categoria: "Apple", precio: 9999, stock: 6, imagen: "imagenes/iphone13.png" },

        { id: 5, nombre: "Samsung S24 Ultra", categoria: "Samsung", precio: 21999, stock: 4, imagen: "imagenes/samsung24ultra.png" },
        { id: 6, nombre: "Samsung Galaxy A55", categoria: "Samsung", precio: 7999, stock: 10, imagen: "imagenes/samsungA55.png" },
        { id: 7, nombre: "Samsung S23 FE", categoria: "Samsung", precio: 10999, stock: 7, imagen: "imagenes/samsungS23FE.png" },
        { id: 8, nombre: "Samsung A35", categoria: "Samsung", precio: 5999, stock: 9, imagen: "imagenes/samsungA35.png" },

        { id: 9, nombre: "Xiaomi 14", categoria: "Xiaomi", precio: 13999, stock: 5, imagen: "imagenes/xiaomi14.png" },
        { id: 10, nombre: "Redmi Note 13 Pro", categoria: "Xiaomi", precio: 6499, stock: 12, imagen: "imagenes/redmi13pro.png" },
        { id: 11, nombre: "Poco X6 Pro", categoria: "Xiaomi", precio: 6999, stock: 8, imagen: "imagenes/pocoX6pro.png" },
        { id: 12, nombre: "Redmi Note 13", categoria: "Xiaomi", precio: 3999, stock: 10, imagen: "imagenes/redmi13.png" }
    ];

    // Arreglo donde se guardan los productos y cantidades agregados al carrito.
    const carrito = [];

    // Guarda los codigos de los pedidos para evitar que se repitan.
    const pedidosGenerados = [];

    // Almacena el porcentaje de descuento aplicado actualmente.
    let descuentoActual = 0;

    // Referencias a los elementos HTML que JavaScript necesita actualizar.
    const catalogo = document.getElementById("catalogo-productos");
    const listaCarrito = document.getElementById("lista-carrito");
    const busqueda = document.getElementById("busqueda");
    const categoria = document.getElementById("categoria");
    const contador = document.getElementById("contador");
    const total = document.getElementById("total");
    const descuento = document.getElementById("descuento");

    // Referencias a los espacios donde se muestran mensajes al usuario.
    const mensajeCatalogo = document.getElementById("mensaje-catalogo");
    const mensajeCupon = document.getElementById("mensaje-cupon");
    const mensajePedido = document.getElementById("mensaje-pedido");

    // Referencias al campo del cupon y al contenedor del resumen por categoria.
    const codigoCupon = document.getElementById("codigo-cupon");
    const resumenCategorias = document.getElementById("resumen-categorias");

    // Muestra un mensaje y cambia su clase CSS para indicar error o exito.
    function mostrarMensaje(elemento, texto, tipo) {
        elemento.textContent = texto;
        elemento.classList.remove("error", "ok");
        elemento.classList.add(tipo);
    }

    // Filtra los productos por el texto escrito y por la categoria seleccionada.
    function filtrarProductos(productos, texto, categoria = "todas") {
        const busquedaTexto = texto.trim().toLowerCase();

        // filter() conserva solamente los productos que cumplen las condiciones.
        return productos.filter(function(producto) {
            const coincideTexto = producto.nombre.toLowerCase().includes(busquedaTexto);
            const coincideCategoria = categoria === "todas" || producto.categoria === categoria;

            return coincideTexto && coincideCategoria;
        });
    }

    // Crea y muestra las tarjetas de los productos en el catalogo.
    function dibujarProductos(lista) {
        // DocumentFragment permite reunir las tarjetas antes de agregarlas al DOM.
        const fragmento = document.createDocumentFragment();

        // Elimina las tarjetas anteriores para mostrar los resultados actualizados.
        catalogo.replaceChildren();

        // forEach() recorre cada producto de la lista recibida.
        lista.forEach(function(producto) {
            // Crea la tarjeta principal y guarda el id del producto en data-id.
            const tarjeta = document.createElement("article");
            tarjeta.classList.add("tarjeta");
            tarjeta.dataset.id = producto.id;

            const imagen = document.createElement("div");
            imagen.classList.add("producto-imagen");

            const foto = document.createElement("img");
            foto.src = producto.imagen;
            foto.alt = producto.nombre;

            imagen.append(foto);

            const informacion = document.createElement("div");
            informacion.classList.add("producto-info");

            const marca = document.createElement("span");
            marca.classList.add("categoria-producto");
            marca.textContent = producto.categoria;

            const nombre = document.createElement("h3");
            nombre.textContent = producto.nombre;

            const precio = document.createElement("p");
            precio.classList.add("precio");
            precio.textContent = "$" + producto.precio.toLocaleString("es-MX");

            const existencia = document.createElement("p");
            existencia.classList.add("stock");
            existencia.textContent = "Existencias: " + producto.stock;

            // Crea el boton para agregar el producto al carrito.
            const boton = document.createElement("button");
            boton.classList.add("boton-agregar");
            boton.textContent = producto.stock > 0 ? "Agregar al carrito" : "Agotado";
            boton.dataset.accion = "agregar";
            boton.dataset.id = producto.id;
            boton.disabled = producto.stock === 0;

            informacion.append(marca, nombre, precio, existencia, boton);
            tarjeta.append(imagen, informacion);
            fragmento.append(tarjeta);
        });

        // Inserta todas las tarjetas reunidas en el catalogo.
        catalogo.append(fragmento);

        // Si no hay resultados, muestra un mensaje al usuario.
        mensajeCatalogo.textContent = lista.length === 0
            ? "No se encontraron productos."
            : "";
    }

    // Obtiene los valores de busqueda y categoria y vuelve a dibujar el catalogo.
    function actualizarCatalogo() {
        const resultado = filtrarProductos(productos, busqueda.value, categoria.value);
        dibujarProductos(resultado);
    }

    // Suma los subtotales del carrito y aplica el descuento indicado.
    function calcularTotal(carrito, descuento = 0) {
        let subtotal = 0;

        // Recorre cada linea del carrito para sumar su importe al subtotal.
        carrito.forEach(function(item) {
            // find() busca en el catalogo el producto que corresponde al id.
            const producto = productos.find(function(p) {
                return p.id === item.id;
            });

            if (producto) {
                subtotal += producto.precio * item.cantidad;
            }
        });

        return subtotal * (1 - descuento);
    }

    // Dibuja el carrito y actualiza las unidades, el descuento y el total.
    function dibujarCarrito() {
        // DocumentFragment permite reunir las lineas del carrito antes de agregarlas al DOM.
        const fragmento = document.createDocumentFragment();
        let unidades = 0;

        // while elimina los elementos anteriores hasta dejar vacio el contenedor.
        while (listaCarrito.firstElementChild) {
            listaCarrito.firstElementChild.remove();
        }

        // Recorre cada linea del carrito para mostrar sus datos.
        carrito.forEach(function(item) {
            // find() busca en el catalogo el producto que corresponde al id.
            const producto = productos.find(function(p) {
                return p.id === item.id;
            });

            if (producto) {
                unidades += item.cantidad;

                // Crea el contenedor visual de una linea del carrito.
                const linea = document.createElement("div");
                linea.classList.add("linea-carrito");

                const informacion = document.createElement("div");

                const nombre = document.createElement("h3");
                nombre.textContent = producto.nombre;

                const precio = document.createElement("p");
                precio.textContent = "Subtotal: $" + (producto.precio * item.cantidad).toLocaleString("es-MX");

                const cantidad = document.createElement("div");
                cantidad.classList.add("cantidad");
                cantidad.textContent = "Cantidad: " + item.cantidad;

                // El boton contiene la accion y el id del producto que se quitara.
                const quitar = document.createElement("button");
                quitar.classList.add("boton-quitar");
                quitar.textContent = "Quitar";
                quitar.dataset.accion = "quitar";
                quitar.dataset.id = producto.id;

                informacion.append(nombre, precio);
                linea.append(informacion, cantidad, quitar);
                fragmento.append(linea);
            }
        });

        listaCarrito.append(fragmento);

        // Actualiza el contador con el numero total de unidades.
        contador.textContent = unidades;

        // Si el carrito esta vacio, muestra un mensaje dentro del contenedor.
        if (carrito.length === 0) {
            const vacio = document.createElement("p");
            vacio.textContent = "Tu carrito esta vacio.";
            listaCarrito.append(vacio);
        }

        // Calcula el subtotal sin descuento y el total con el descuento actual.
        const subtotal = calcularTotal(carrito);
        const totalFinal = calcularTotal(carrito, descuentoActual);

        descuento.textContent = "$" + (subtotal - totalFinal).toLocaleString("es-MX", {
            minimumFractionDigits: 2
        });

        total.textContent = "$" + totalFinal.toLocaleString("es-MX", {
            minimumFractionDigits: 2
        });
    }

    // Agrega una unidad al carrito si el producto tiene existencias.
    function agregarProducto(id) {
        const producto = productos.find(function(p) {
            return p.id === id;
        });

        // Comprueba que el producto exista y que tenga inventario disponible.
        if (!producto || producto.stock === 0) {
            mostrarMensaje(mensajePedido, "Producto sin existencias.", "error");
            return;
        }

        // find() revisa si el producto ya se encuentra en el carrito.
        const existente = carrito.find(function(item) {
            return item.id === id;
        });

        // Impide agregar mas unidades de las que existen en el catalogo.
        if (existente && existente.cantidad >= producto.stock) {
            mostrarMensaje(mensajePedido, "No puedes agregar mas unidades de las disponibles.", "error");
            return;
        }

        if (existente) {
            existente.cantidad++;
        } else {
            // push() agrega una nueva linea al final del arreglo del carrito.
            carrito.push({ id: id, cantidad: 1 });
        }

        mostrarMensaje(mensajePedido, "Producto agregado correctamente.", "ok");
        dibujarCarrito();
    }

    // Disminuye una unidad y elimina la linea si la cantidad llega a cero.
    function quitarProducto(id) {
        // findIndex() devuelve la posicion del producto dentro del carrito.
        const posicion = carrito.findIndex(function(item) {
            return item.id === id;
        });

        if (posicion === -1) {
            return;
        }

        carrito[posicion].cantidad--;

        if (carrito[posicion].cantidad === 0) {
            // splice() elimina del arreglo la linea cuya cantidad llego a cero.
            carrito.splice(posicion, 1);
        }

        dibujarCarrito();
        mostrarMensaje(mensajePedido, "Producto quitado del carrito.", "ok");
    }

    // Devuelve el porcentaje de descuento correspondiente al cupon.
    function descuentoPorCupon(codigo) {
        // trim() quita espacios, toUpperCase() convierte a mayusculas y switch compara el codigo.
        switch (codigo.trim().toUpperCase()) {
            case "CELULAR10":
                return 0.10;
            case "ESTRENO15":
                return 0.15;
            case "TECNO5":
                return 0.05;

            // Si el codigo no coincide con los cupones disponibles, devuelve cero.
            default:
                return 0;
        }
    }

    // Valida el codigo ingresado y aplica el descuento si es correcto.
    function aplicarCupon() {
        const codigo = codigoCupon.value.trim();

        // Evita aplicar el cupon cuando el campo esta vacio.
        if (codigo === "") {
            mostrarMensaje(mensajeCupon, "Ingresa un codigo de cupon.", "error");
            return;
        }

        // Obtiene el porcentaje correspondiente al codigo ingresado.
        const resultado = descuentoPorCupon(codigo);

        if (resultado === 0) {
            descuentoActual = 0;
            mostrarMensaje(mensajeCupon, "El cupon ingresado no es valido.", "error");
        } else {
            descuentoActual = resultado;
            mostrarMensaje(mensajeCupon, "Cupon aplicado: " + (resultado * 100) + "% de descuento.", "ok");
        }

        dibujarCarrito();
    }

    // Construye una tabla con las unidades y subtotales agrupados por categoria.
    function crearResumenPorCategoria(carrito) {
        const tabla = document.createElement("table");
        tabla.classList.add("tabla-resumen");
        const encabezado = document.createElement("thead");
        const filaEncabezado = document.createElement("tr");

        ["Categoria", "Unidades", "Subtotal"].forEach(function(texto) {
            const celda = document.createElement("th");
            celda.textContent = texto;
            filaEncabezado.append(celda);
        });

        encabezado.append(filaEncabezado);
        tabla.append(encabezado);

        const cuerpo = document.createElement("tbody");

        // Lista de categorias que se revisaran para elaborar el resumen.
        const categorias = ["Apple", "Samsung", "Xiaomi"];

        // Ciclo exterior: procesa una categoria a la vez.
        categorias.forEach(function(nombreCategoria) {
            let unidades = 0;
            let subtotal = 0;

            // Ciclo interior: revisa cada linea del carrito para esa categoria.
            carrito.forEach(function(item) {
                const producto = productos.find(function(p) {
                    return p.id === item.id;
                });

                // Si el producto pertenece a la categoria actual, suma unidades y subtotal.
                if (producto && producto.categoria === nombreCategoria) {
                    unidades += item.cantidad;
                    subtotal += producto.precio * item.cantidad;
                }
            });

            if (unidades > 0) {
                const fila = document.createElement("tr");

                const celdaCategoria = document.createElement("td");
                celdaCategoria.textContent = nombreCategoria;

                const celdaUnidades = document.createElement("td");
                celdaUnidades.textContent = unidades;

                const celdaSubtotal = document.createElement("td");
                celdaSubtotal.textContent = "$" + subtotal.toLocaleString("es-MX");

                fila.append(celdaCategoria, celdaUnidades, celdaSubtotal);
                cuerpo.append(fila);
            }
        });

        tabla.append(cuerpo);
        resumenCategorias.replaceChildren(tabla);
    }

    // Valida el carrito, genera un codigo unico y registra el pedido.
    function finalizarPedido() {

        // No permite finalizar la compra si el carrito esta vacio.
        if (carrito.length === 0) {
            mostrarMensaje(mensajePedido, "No puedes finalizar un pedido con el carrito vacio.", "error");
            return;
        }

        // do...while genera codigos hasta encontrar uno que no se haya utilizado.
        let codigo;
        do {
            // Math.random() genera el numero; padStart() completa cuatro digitos.
            codigo = "PED-" + String(Math.floor(Math.random() * 10000)).padStart(4, "0");

        // includes() comprueba si el codigo ya existe en el arreglo.
        } while (pedidosGenerados.includes(codigo));

        // push() guarda el codigo generado para no repetirlo en esta sesion.
        pedidosGenerados.push(codigo);

        // Crea el resumen antes de vaciar el carrito.
        crearResumenPorCategoria(carrito);

        mostrarMensaje(mensajePedido, "Pedido realizado correctamente. Codigo: " + codigo, "ok");

        // while repite la eliminacion hasta que el carrito quede vacio.
        while (carrito.length > 0) {
            // pop() elimina la ultima linea del arreglo del carrito.
            carrito.pop();
        }

        descuentoActual = 0;
        codigoCupon.value = "";
        mensajeCupon.textContent = "";
        mensajeCupon.classList.remove("error", "ok");

        dibujarCarrito();
    }

    // Un solo escuchador click atiende los botones mediante delegacion de eventos.
    document.querySelector(".contenedor").addEventListener("click", function(evento) {

        // closest() localiza el boton con data-accion, aunque se pulse algo dentro de el.
        const boton = evento.target.closest("[data-accion]");

        if (!boton) {
            return;
        }

        // Lee la accion y el id del boton para decidir que funcion ejecutar.
        const accion = boton.dataset.accion;
        const id = Number(boton.dataset.id);

        if (accion === "agregar") {
            agregarProducto(id);
        }

        if (accion === "quitar") {
            quitarProducto(id);
        }

        if (accion === "aplicar") {
            aplicarCupon();
            
        }

        if (accion === "finalizar") {
            finalizarPedido();
        }
    });

    // Escucha la busqueda y el cambio de categoria para actualizar el catalogo.
    busqueda.addEventListener("input", actualizarCatalogo);
    categoria.addEventListener("change", actualizarCatalogo);

    // Muestra el catalogo y el carrito al iniciar la tienda.
    dibujarProductos(productos);
    dibujarCarrito();
}

// Llama a la funcion principal para poner en marcha la tienda.
iniciar();

 // =====================================
 // CONFIGURACIÓN Y PRECIOS
 // =====================================

const precios = {
    "Recipientes": 299,
    "Botellas": 199,
    "Termos": 349,
    "Organizadores": 249
};

// Coloca aquí el número de WhatsApp del negocio
const telefono = "527121984224";

// Carrito de compras
let carrito = [];


// =====================================
// ABRIR Y CERRAR CARRITO
// =====================================

function toggleCarrito() {

    document.getElementById("carrito-desplegable")
        .classList.toggle("activo");

}


// =====================================
// AGREGAR PRODUCTOS NORMALES
// =====================================

function agregarAlCarrito(nombre) {

    if (!precios[nombre]) {
        return;
    }

    let producto = carrito.find(
        item => item.nombre === nombre
    );

    if (producto) {

        producto.cantidad++;

    } else {

        carrito.push({
            nombre: nombre,
            precio: precios[nombre],
            cantidad: 1
        });

    }

    actualizarCarrito();

    alert("¡Producto agregado al carrito! 💗");

}


// =====================================
// AGREGAR PROMOCIONES
// =====================================

function agregarPromocion(tipo) {

    let producto;

    if (tipo === "Botellas") {

        producto = {
            nombre: "Promoción: 2 Botellas (10% OFF)",
            precio: 358.20,
            cantidad: 1
        };

    }

    else if (tipo === "Recipientes") {

        producto = {
            nombre: "Promoción: 2 Recipientes (15% OFF)",
            precio: 508.30,
            cantidad: 1
        };

    }

    else if (tipo === "Combo") {

        producto = {
            nombre: "Combo: 1 Termo + 1 Organizador",
            precio: 499.00,
            cantidad: 1
        };

    }

    else {
        return;
    }

    // Si ya existe la promoción, aumenta su cantidad
    let existente = carrito.find(
        item => item.nombre === producto.nombre
    );

    if (existente) {

        existente.cantidad++;

    } else {

        carrito.push(producto);

    }

    actualizarCarrito();

    alert("¡Promoción agregada correctamente! 🎉");

}


// =====================================
// ACTUALIZAR CARRITO
// =====================================

function actualizarCarrito() {

    const lista = document.getElementById("lista-carrito");
    const contador = document.getElementById("contador-carrito");
    const totalProductos = document.getElementById("total-productos");
    const totalPrecio = document.getElementById("total-precio");

    lista.innerHTML = "";

    let cantidadTotal = 0;
    let precioTotal = 0;

    // Comprobar si está vacío
    if (carrito.length === 0) {

        lista.innerHTML = `
            <p class="carrito-vacio">
                Tu carrito está vacío.
            </p>
        `;

    }

    // Mostrar productos
    carrito.forEach((producto, index) => {

        // Evitar errores NaN
        producto.precio = Number(producto.precio) || 0;
        producto.cantidad = Number(producto.cantidad) || 1;

        let subtotal = producto.precio * producto.cantidad;

        cantidadTotal += producto.cantidad;
        precioTotal += subtotal;

        lista.innerHTML += `

            <div class="item-carrito">

                <div>

                    <strong>${producto.nombre}</strong>

                    <p>
                        Precio: $${producto.precio.toFixed(2)} MXN
                    </p>

                    <p>
                        Cantidad: ${producto.cantidad}
                    </p>

                    <p>
                        Subtotal: $${subtotal.toFixed(2)} MXN
                    </p>

                </div>

                <button
                    onclick="eliminarProducto(${index})">
                    ✖
                </button>

            </div>

            <hr>

        `;

    });

    // Actualizar cantidades y totales
    contador.textContent = cantidadTotal;

    totalProductos.textContent = cantidadTotal;

    totalPrecio.textContent = precioTotal.toFixed(2);

}


// =====================================
// ELIMINAR PRODUCTOS
// =====================================

function eliminarProducto(index) {

    carrito.splice(index, 1);

    actualizarCarrito();

}


// =====================================
// VACIAR CARRITO
// =====================================

function vaciarCarrito() {

    if (carrito.length === 0) {

        alert("Tu carrito ya está vacío.");

        return;

    }

    carrito = [];

    actualizarCarrito();

    alert("Tu carrito se ha vaciado. 💗");

}


// =====================================
// FINALIZAR COMPRA POR WHATSAPP
// =====================================

function finalizarCompra() {

    if (carrito.length === 0) {

        alert("Tu carrito está vacío. Agrega algún producto.");

        return;

    }

    let mensaje = "¡Hola! Me gustaría consultar el siguiente pedido de Tupperware:\n\n";

    let total = 0;

    carrito.forEach(producto => {

        let subtotal = producto.precio * producto.cantidad;

        mensaje += `${producto.nombre} x${producto.cantidad} - $${subtotal.toFixed(2)} MXN\n`;

        total += subtotal;

    });

    mensaje += `\nTotal: $${total.toFixed(2)} MXN`;

    mensaje += "\n¡Gracias!";

    window.open(
        `https://wa.me/${telefono}?text=${encodeURIComponent(mensaje)}`,
        "_blank"
    );

}


// =====================================
// MOSTRAR PROMOCIÓN GENERAL
// =====================================

function mostrarPromocion() {

    document.getElementById("mensaje-promocion").textContent =

        "¡Aprovecha nuestras promociones! 🎉 10% de descuento en 2 botellas, 15% de descuento en 2 recipientes y un combo de termo + organizador por solo $499 MXN. ¡Agrégalas a tu carrito! 💗";

}


// =====================================
// CHATPOINT - ASISTENTE VIRTUAL
// =====================================

function enviarMensaje() {

    const input = document.getElementById("mensaje-usuario");

    const mensajes = document.getElementById("chat-mensajes");

    let texto = input.value.trim();

    if (texto === "") return;

    // Mostrar mensaje del cliente
    const usuario = document.createElement("div");

    usuario.className = "mensaje usuario";

    usuario.textContent = texto;

    mensajes.appendChild(usuario);

    let pregunta = texto.toLowerCase();

    let respuesta = "";

    // =================================
    // RESPUESTAS AUTOMÁTICAS
    // =================================

    if (
        pregunta.includes("hola") ||
        pregunta.includes("buenas") ||
        pregunta.includes("buenos días")
    ) {

        respuesta = "¡Hola! 💗 Qué gusto tenerte en Tupperware. ¿En qué puedo ayudarte hoy?";

    }

    else if (
        pregunta.includes("productos") ||
        pregunta.includes("venden") ||
        pregunta.includes("catálogo")
    ) {

        respuesta = "¡Tenemos productos ideales para tu hogar! 🛍️\n\n• Recipientes: para conservar alimentos.\n• Botellas: para llevar tus bebidas.\n• Termos: para transportar tus bebidas.\n• Organizadores: para mantener todo en orden.\n\n¿Cuál te gustaría conocer mejor?";

    }

    else if (
        pregunta.includes("promoción") ||
        pregunta.includes("promociones") ||
        pregunta.includes("descuento") ||
        pregunta.includes("oferta")
    ) {

        respuesta = "🎁 ¡Tenemos estas promociones especiales!\n\n🥤 2 Botellas con 10% de descuento: $358.20 MXN.\n\n🥡 2 Recipientes con 15% de descuento: $508.30 MXN.\n\n✨ Combo de 1 termo + 1 organizador: $499 MXN.\n\n¡Puedes agregarlas directamente a tu carrito!";

    }

    else if (
        pregunta.includes("precio") ||
        pregunta.includes("cuestan") ||
        pregunta.includes("costo")
    ) {

        respuesta = "¡Claro! Estos son nuestros precios:\n\n🥡 Recipientes: $299 MXN\n🥤 Botellas: $199 MXN\n☕ Termos: $349 MXN\n📦 Organizadores: $249 MXN\n\n¿Te gustaría conocer nuestras promociones?";

    }

    else if (pregunta.includes("recipiente")) {

        respuesta = "🥡 ¡Nuestros recipientes son una excelente opción!\n\nPrecio: $299 MXN cada uno.\n\nTambién tenemos una promoción de 2 recipientes por $508.30 MXN, con 15% de descuento. 💗";

    }

    else if (pregunta.includes("botella")) {

        respuesta = "🥤 ¡Tenemos botellas prácticas para ti!\n\nPrecio: $199 MXN cada una.\n\nTambién puedes llevar 2 botellas por $358.20 MXN, con 10% de descuento.";

    }

    else if (pregunta.includes("termo")) {

        respuesta = "☕ Nuestros termos tienen un precio de $349 MXN.\n\nTambién puedes aprovechar nuestro combo de un termo y un organizador por $499 MXN.";

    }

    else if (pregunta.includes("organizador")) {

        respuesta = "📦 Nuestros organizadores tienen un precio de $249 MXN.\n\nTambién forman parte de nuestro combo especial con un termo por $499 MXN.";

    }

    else if (
        pregunta.includes("pedido") ||
        pregunta.includes("comprar") ||
        pregunta.includes("compra")
    ) {

        respuesta = "📦 ¡Hacer tu pedido es muy fácil!\n\n1. Selecciona tus productos favoritos.\n2. Agrégalos a tu carrito.\n3. Revisa las cantidades y el total.\n4. Selecciona consultar pedido por WhatsApp.\n\n¡Así de sencillo! 💗";

    }

    else if (
        pregunta.includes("carrito") ||
        pregunta.includes("agregar")
    ) {

        respuesta = "🛒 Para agregar un producto, ve a nuestra sección de productos o promociones y presiona el botón 'Agregar al carrito'. Después podrás consultar tu pedido desde la esquina superior derecha.";

    }

    else if (
        pregunta.includes("asesor") ||
        pregunta.includes("persona") ||
        pregunta.includes("ayuda")
    ) {

        respuesta = "¡Por supuesto! 💗 Puedes comunicarte directamente con uno de nuestros asesores utilizando el botón de WhatsApp que aparece debajo del chat.";

    }

    else if (pregunta.includes("gracias")) {

        respuesta = "¡Con mucho gusto! 💗 Gracias por visitar Tupperware. ¡Esperamos que encuentres tus productos favoritos!";

    }

    else if (
        pregunta.includes("adiós") ||
        pregunta.includes("hasta luego")
    ) {

        respuesta = "¡Hasta pronto! 👋 Gracias por visitarnos. Recuerda que en Tupperware estamos para ayudarte.";

    }

    else {

        respuesta = "¡Gracias por tu pregunta! 😊 Puedo ayudarte con información sobre productos, precios, promociones y pedidos. También puedes comunicarte con un asesor.";

    }

    // Mostrar respuesta del ChatPoint
    input.value = "";

    setTimeout(() => {

        const bot = document.createElement("div");

        bot.className = "mensaje bot";

        bot.style.whiteSpace = "pre-line";

        bot.textContent = respuesta;

        mensajes.appendChild(bot);

        mensajes.scrollTop = mensajes.scrollHeight;

    }, 500);

    mensajes.scrollTop = mensajes.scrollHeight;

}


// =====================================
// ENVIAR MENSAJE CON ENTER
// =====================================

function detectarEnter(event) {

    if (event.key === "Enter") {

        enviarMensaje();

    }

}


// =====================================
// CONTACTAR A UN ASESOR
// =====================================

function contactarAsesor() {

    const mensaje = "Hola, estoy en la tienda Tupperware y me gustaría recibir información sobre sus productos.";

    window.open(
        `https://wa.me/${telefono}?text=${encodeURIComponent(mensaje)}`,
        "_blank"
    );

}


// =====================================
// PREGUNTAS RÁPIDAS DEL CHATPOINT
// =====================================

function preguntaRapida(texto) {

    document.getElementById("mensaje-usuario").value = texto;

    enviarMensaje();

}


// =====================================
// INICIAR APLICACIÓN
// =====================================

document.addEventListener("DOMContentLoaded", function() {

    actualizarCarrito();

});

// Variables globales
let carrito = [];
let total = 0;

// Elementos del DOM
const carritoContador = document.getElementById("carrito-contador");
const carritoLista = document.getElementById("carrito-lista");
const carritoTotal = document.getElementById("carrito-total");
const carritoDiv = document.getElementById("carrito");
const btnCarrito = document.getElementById("btn-carrito");

// Mostrar / ocultar carrito
btnCarrito.addEventListener("click", () => {
  carritoDiv.style.display = carritoDiv.style.display === "block" ? "none" : "block";
});

// Añadir productos al carrito
document.querySelectorAll(".producto").forEach(producto => {
  const btn = producto.querySelector(".btn-carrito");
  btn.addEventListener("click", () => {
    const nombre = producto.querySelector("h3").innerText;
    const precioTexto = producto.querySelector("p").innerText.replace("$","").replace(".","");
    const precio = parseInt(precioTexto);

    carrito.push({ nombre, precio });
    total += precio;

    actualizarCarrito();
  });
});

// Actualizar carrito
function actualizarCarrito() {
  // Actualizar contador
  carritoContador.innerText = carrito.length;

  // Lista de productos
  carritoLista.innerHTML = "";
  carrito.forEach((item, index) => {
    let li = document.createElement("li");
    li.innerHTML = `${item.nombre} - $${item.precio} 
      <button onclick="eliminarDelCarrito(${index})">❌</button>`;
    carritoLista.appendChild(li);
  });

  // Total
  carritoTotal.innerText = `Total: $${total}`;
}

// Eliminar producto del carrito
function eliminarDelCarrito(index) {
  total -= carrito[index].precio;
  carrito.splice(index, 1);
  actualizarCarrito();
}
document.addEventListener("DOMContentLoaded", () => {
  const botonesCarrito = document.querySelectorAll(".btn-carrito");
  const carritoContador = document.getElementById("carrito-contador");
  const carritoLista = document.getElementById("carrito-lista");
  const carritoTotal = document.getElementById("carrito-total");

  // Recuperar carrito guardado
  let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

  // Función para actualizar carrito en la vista y en localStorage
  function actualizarCarrito() {
    carritoLista.innerHTML = "";
    let total = 0;

    carrito.forEach((item, index) => {
      const li = document.createElement("li");
      li.textContent = `${item.nombre} - $${item.precio}`;
      carritoLista.appendChild(li);
      total += item.precio;
    });

    carritoContador.textContent = carrito.length;
    carritoTotal.textContent = `Total: $${total}`;
    localStorage.setItem("carrito", JSON.stringify(carrito));
  }

  // Evento de añadir producto
  botonesCarrito.forEach((boton) => {
    boton.addEventListener("click", (e) => {
      const producto = e.target.parentElement;
      const nombre = producto.querySelector("h3").textContent;
      const precioTexto = producto.querySelector("p").textContent.replace("$", "").replace(".", "");
      const precio = parseInt(precioTexto);

      carrito.push({ nombre, precio });
      actualizarCarrito();
    });
  });

  // Inicializar carrito al cargar la página
  actualizarCarrito();
});

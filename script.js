let carrito = [];

// AGREGAR PRODUCTO
function agregar(nombre, imagen){
  carrito.push({nombre, imagen});
  mostrarCarrito();
}

// ELIMINAR
function eliminar(index){
  carrito.splice(index, 1);
  mostrarCarrito();
}

// MOSTRAR CARRITO
function mostrarCarrito(){
  let contenedor = document.getElementById("carrito");
  contenedor.innerHTML = "";

  carrito.forEach((producto, index) => {
    contenedor.innerHTML += `
      <div class="item">
        <img src="${producto.imagen}" width="50">
        ${producto.nombre}
        <button onclick="eliminar(${index})">❌</button>
      </div>
    `;
  });
}

// FILTRO
function filtrar(categoria){
  let productos = document.querySelectorAll(".producto");

  productos.forEach(p => {
    if(categoria === "all"){
      p.style.display = "block";
    } else {
      p.style.display = p.classList.contains(categoria) ? "block" : "none";
    }
  });
}

// WHATSAPP
function enviarPedido(){
  let numero = "18495411330";
  let mensajeUsuario = document.getElementById("mensaje").value;

  let texto = "Hola, quiero pedir:\n";

  carrito.forEach(p => {
    texto += "- " + p.nombre + "\n";
  });

  if(mensajeUsuario){
    texto += "\nNota: " + mensajeUsuario;
  }

  let url = `https://wa.me/${numero}?text=${encodeURIComponent(texto)}`;
  window.open(url, "_blank");
}
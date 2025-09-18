const API_URL = "http://localhost:3000";

// CLIENTES ===================

// Crear cliente
document.getElementById("formCliente").addEventListener("submit", async (e) => {
  e.preventDefault();

  const nombre = document.getElementById("nombreCliente").value;
  const correo = document.getElementById("correoCliente").value;

  const res = await fetch(`${API_URL}/clientes`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ nombre, correo }),
  });

  if (res.ok) {
    alert("Cliente creado con éxito");
    document.getElementById("formCliente").reset();
    getClientes();
  } else {
    alert("Error al crear cliente");
  }
});

// Listar clientes
async function getClientes() {
  const res = await fetch(`${API_URL}/clientes`);
  const clientes = await res.json();

  const tbody = document.querySelector("#tablaClientes tbody");
  tbody.innerHTML = "";

  clientes.forEach((c) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${c.id_cliente}</td>
      <td>${c.nombre}</td>
      <td>${c.correo}</td>
      <td>
        <button onclick="deleteCliente(${c.id_cliente})">Eliminar</button>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

// Eliminar cliente
async function deleteCliente(id) {
  if (!confirm("¿Seguro que deseas eliminar este cliente?")) return;

  const res = await fetch(`${API_URL}/clientes/${id}`, { method: "DELETE" });

  if (res.ok) {
    alert("Cliente eliminado");
    getClientes();
  } else {
    alert("Error al eliminar cliente");
  }
}

// PEDIDOS ===================

// Crear pedido
document.getElementById("formPedido").addEventListener("submit", async (e) => {
  e.preventDefault();

  const id_cliente = document.getElementById("idClientePedido").value;
  const producto = document.getElementById("productoPedido").value;
  const precio = document.getElementById("precioPedido").value;
  const fecha = document.getElementById("fechaPedido").value;

  const res = await fetch(`${API_URL}/pedidos`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ id_cliente, producto, precio, fecha }),
  });

  if (res.ok) {
    alert("Pedido creado con éxito");
    document.getElementById("formPedido").reset();
    getPedidos();
  } else {
    alert("Error al crear pedido");
  }
});

// Listar pedidos
async function getPedidos() {
  const res = await fetch(`${API_URL}/pedidos`);
  const pedidos = await res.json();

  const tbody = document.querySelector("#tablaPedidos tbody");
  tbody.innerHTML = "";

  pedidos.forEach((p) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${p.id_pedido}</td>
      <td>${p.id_cliente}</td>
      <td>${p.producto}</td>
      <td>${p.precio}</td>
      <td>${new Date(p.fecha).toLocaleDateString()}</td>
    `;
    tbody.appendChild(tr);
  });
}

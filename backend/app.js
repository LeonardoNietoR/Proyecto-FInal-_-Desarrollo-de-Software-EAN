// app.js
const express = require("express");
const { Pool } = require("pg");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// conexión a PostgreSQL
const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "gestion_pedidos",
  password: "nuevaclave",
  port: 5432,
});

//prueba
app.get("/", (req, res) => {
  res.send("API de Gestión de Pedidos funcionando");
});

//////////////////////////////////
// CRUD CLIENTE
//////////////////////////////////
app.get("/clientes", async (req, res) => {
  const result = await pool.query("SELECT * FROM cliente");
  res.json(result.rows);
});

app.post("/clientes", async (req, res) => {
  const { nombre, correo } = req.body;
  const result = await pool.query(
    "INSERT INTO cliente (nombre, correo) VALUES ($1, $2) RETURNING *",
    [nombre, correo]
  );
  res.json(result.rows[0]);
});

app.put("/clientes/:id", async (req, res) => {
  const { id } = req.params;
  const { nombre, correo } = req.body;
  const result = await pool.query(
    "UPDATE cliente SET nombre=$1, correo=$2 WHERE id_cliente=$3 RETURNING *",
    [nombre, correo, id]
  );
  res.json(result.rows[0]);
});

app.delete("/clientes/:id", async (req, res) => {
  const { id } = req.params;
  await pool.query("DELETE FROM cliente WHERE id_cliente=$1", [id]);
  res.json({ message: "Cliente eliminado" });
});

//////////////////////////////////
// CRUD PRODUCTO
//////////////////////////////////
app.get("/productos", async (req, res) => {
  const result = await pool.query("SELECT * FROM producto");
  res.json(result.rows);
});

app.post("/productos", async (req, res) => {
  const { nombre, precio } = req.body;
  const result = await pool.query(
    "INSERT INTO producto (nombre, precio) VALUES ($1, $2) RETURNING *",
    [nombre, precio]
  );
  res.json(result.rows[0]);
});

app.put("/productos/:id", async (req, res) => {
  const { id } = req.params;
  const { nombre, precio } = req.body;
  const result = await pool.query(
    "UPDATE producto SET nombre=$1, precio=$2 WHERE id_producto=$3 RETURNING *",
    [nombre, precio, id]
  );
  res.json(result.rows[0]);
});

app.delete("/productos/:id", async (req, res) => {
  const { id } = req.params;
  await pool.query("DELETE FROM producto WHERE id_producto=$1", [id]);
  res.json({ message: "Producto eliminado" });
});

//////////////////////////////////
// CRUD PEDIDO
//////////////////////////////////
app.get("/pedidos", async (req, res) => {
  const result = await pool.query("SELECT * FROM pedido");
  res.json(result.rows);
});

app.post("/pedidos", async (req, res) => {
  const { id_cliente, fecha } = req.body;
  const result = await pool.query(
    "INSERT INTO pedido (id_cliente, fecha) VALUES ($1, $2) RETURNING *",
    [id_cliente, fecha]
  );
  res.json(result.rows[0]);
});

app.put("/pedidos/:id", async (req, res) => {
  const { id } = req.params;
  const { id_cliente, fecha } = req.body;
  const result = await pool.query(
    "UPDATE pedido SET id_cliente=$1, fecha=$2 WHERE id_pedido=$3 RETURNING *",
    [id_cliente, fecha, id]
  );
  res.json(result.rows[0]);
});

app.delete("/pedidos/:id", async (req, res) => {
  const { id } = req.params;
  await pool.query("DELETE FROM pedido WHERE id_pedido=$1", [id]);
  res.json({ message: "Pedido eliminado" });
});

//////////////////////////////////
// CRUD DETALLEPEDIDO
//////////////////////////////////
app.get("/detalles", async (req, res) => {
  const result = await pool.query("SELECT * FROM detallepedido");
  res.json(result.rows);
});

app.post("/detalles", async (req, res) => {
  const { id_pedido, id_producto, cantidad } = req.body;
  const result = await pool.query(
    "INSERT INTO detallepedido (id_pedido, id_producto, cantidad) VALUES ($1, $2, $3) RETURNING *",
    [id_pedido, id_producto, cantidad]
  );
  res.json(result.rows[0]);
});

app.put("/detalles/:id", async (req, res) => {
  const { id } = req.params;
  const { id_pedido, id_producto, cantidad } = req.body;
  const result = await pool.query(
    "UPDATE detallepedido SET id_pedido=$1, id_producto=$2, cantidad=$3 WHERE id_detalle=$4 RETURNING *",
    [id_pedido, id_producto, cantidad, id]
  );
  res.json(result.rows[0]);
});

app.delete("/detalles/:id", async (req, res) => {
  const { id } = req.params;
  await pool.query("DELETE FROM detallepedido WHERE id_detalle=$1", [id]);
  res.json({ message: "Detalle eliminado" });
});

//////////////////////////////////
// CRUD TRANSPORTISTA
//////////////////////////////////
app.get("/transportistas", async (req, res) => {
  const result = await pool.query("SELECT * FROM transportista");
  res.json(result.rows);
});

app.post("/transportistas", async (req, res) => {
  const { nombre } = req.body;
  const result = await pool.query(
    "INSERT INTO transportista (nombre) VALUES ($1) RETURNING *",
    [nombre]
  );
  res.json(result.rows[0]);
});

app.put("/transportistas/:id", async (req, res) => {
  const { id } = req.params;
  const { nombre } = req.body;
  const result = await pool.query(
    "UPDATE transportista SET nombre=$1 WHERE id_transportista=$2 RETURNING *",
    [nombre, id]
  );
  res.json(result.rows[0]);
});

app.delete("/transportistas/:id", async (req, res) => {
  const { id } = req.params;
  await pool.query("DELETE FROM transportista WHERE id_transportista=$1", [id]);
  res.json({ message: "Transportista eliminado" });
});

//////////////////////////////////
// CRUD RUTA
//////////////////////////////////
app.get("/rutas", async (req, res) => {
  const result = await pool.query("SELECT * FROM ruta");
  res.json(result.rows);
});

app.post("/rutas", async (req, res) => {
  const { origen, destino } = req.body;
  const result = await pool.query(
    "INSERT INTO ruta (origen, destino) VALUES ($1, $2) RETURNING *",
    [origen, destino]
  );
  res.json(result.rows[0]);
});

app.put("/rutas/:id", async (req, res) => {
  const { id } = req.params;
  const { origen, destino } = req.body;
  const result = await pool.query(
    "UPDATE ruta SET origen=$1, destino=$2 WHERE id_ruta=$3 RETURNING *",
    [origen, destino, id]
  );
  res.json(result.rows[0]);
});

app.delete("/rutas/:id", async (req, res) => {
  const { id } = req.params;
  await pool.query("DELETE FROM ruta WHERE id_ruta=$1", [id]);
  res.json({ message: "Ruta eliminada" });
});

//////////////////////////////////
// CRUD ENVIO
//////////////////////////////////
app.get("/envios", async (req, res) => {
  const result = await pool.query("SELECT * FROM envio");
  res.json(result.rows);
});

app.post("/envios", async (req, res) => {
  const { id_pedido, id_transportista, id_ruta } = req.body;
  const result = await pool.query(
    "INSERT INTO envio (id_pedido, id_transportista, id_ruta) VALUES ($1, $2, $3) RETURNING *",
    [id_pedido, id_transportista, id_ruta]
  );
  res.json(result.rows[0]);
});

app.put("/envios/:id", async (req, res) => {
  const { id } = req.params;
  const { id_pedido, id_transportista, id_ruta } = req.body;
  const result = await pool.query(
    "UPDATE envio SET id_pedido=$1, id_transportista=$2, id_ruta=$3 WHERE id_envio=$4 RETURNING *",
    [id_pedido, id_transportista, id_ruta, id]
  );
  res.json(result.rows[0]);
});

app.delete("/envios/:id", async (req, res) => {
  const { id } = req.params;
  await pool.query("DELETE FROM envio WHERE id_envio=$1", [id]);
  res.json({ message: "Envio eliminado" });
});

//////////////////////////////////
// CRUD ESTADO
//////////////////////////////////
app.get("/estados", async (req, res) => {
  const result = await pool.query("SELECT * FROM estado");
  res.json(result.rows);
});

app.post("/estados", async (req, res) => {
  const { descripcion } = req.body;
  const result = await pool.query(
    "INSERT INTO estado (descripcion) VALUES ($1) RETURNING *",
    [descripcion]
  );
  res.json(result.rows[0]);
});

app.put("/estados/:id", async (req, res) => {
  const { id } = req.params;
  const { descripcion } = req.body;
  const result = await pool.query(
    "UPDATE estado SET descripcion=$1 WHERE id_estado=$2 RETURNING *",
    [descripcion, id]
  );
  res.json(result.rows[0]);
});

app.delete("/estados/:id", async (req, res) => {
  const { id } = req.params;
  await pool.query("DELETE FROM estado WHERE id_estado=$1", [id]);
  res.json({ message: "Estado eliminado" });
});

//////////////////////////////////
// CRUD ENVIO_ESTADO
//////////////////////////////////
app.get("/envio_estados", async (req, res) => {
  const result = await pool.query("SELECT * FROM envio_estado");
  res.json(result.rows);
});

app.post("/envio_estados", async (req, res) => {
  const { id_envio, id_estado, fecha } = req.body;
  const result = await pool.query(
    "INSERT INTO envio_estado (id_envio, id_estado, fecha) VALUES ($1, $2, $3) RETURNING *",
    [id_envio, id_estado, fecha]
  );
  res.json(result.rows[0]);
});

app.put("/envio_estados/:id", async (req, res) => {
  const { id } = req.params;
  const { id_envio, id_estado, fecha } = req.body;
  const result = await pool.query(
    "UPDATE envio_estado SET id_envio=$1, id_estado=$2, fecha=$3 WHERE id_envio_estado=$4 RETURNING *",
    [id_envio, id_estado, fecha, id]
  );
  res.json(result.rows[0]);
});

app.delete("/envio_estados/:id", async (req, res) => {
  const { id } = req.params;
  await pool.query("DELETE FROM envio_estado WHERE id_envio_estado=$1", [id]);
  res.json({ message: "Envio_Estado eliminado" });
});

//////////////////////////////////
// Iniciar servidor
//////////////////////////////////
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});

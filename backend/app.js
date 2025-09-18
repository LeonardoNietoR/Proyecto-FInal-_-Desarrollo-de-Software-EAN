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
// Iniciar servidor

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});

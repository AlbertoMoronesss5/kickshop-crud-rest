require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const productosRouter = require("./routes/productos");
const categoriasRouter = require("./routes/categorias");
const usuariosRouter = require("./routes/usuarios");
const movimientosRouter = require("./routes/movimientos");
const proveedoresRouter = require("./routes/proveedores");

const app = express();
app.use(express.json());

const PORT = process.env.APP_PORT || 3000;
const DB_URI = process.env.DB_URI || "mongodb://mongo:27017/kickshop";

mongoose
  .connect(DB_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log("MongoDB conectado"))
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });

app.use("/api/productos", productosRouter);
app.use("/api/categorias", categoriasRouter);
app.use("/api/usuarios", usuariosRouter);
app.use("/api/movimientos", movimientosRouter);
app.use("/api/proveedores", proveedoresRouter);

app.get("/", (req, res) => res.send("API KickShop funcionando"));

app.listen(PORT, () => console.log(`Servidor corriendo en puerto ${PORT}`));

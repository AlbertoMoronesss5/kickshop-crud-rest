const mongoose = require("mongoose");

const ProductoSchema = new mongoose.Schema({
  marca: { type: String, required: true },
  modelo: { type: String, required: true },
  talla: { type: Number, required: true },
  color: { type: String, required: true },
  descripcion: { type: String, default: "" },
  precio: { type: Number, required: true },
  stock: { type: Number, default: 0 },
});

module.exports = mongoose.model("Producto", ProductoSchema);

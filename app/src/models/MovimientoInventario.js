const mongoose = require("mongoose");

const MovimientoInventarioSchema = new mongoose.Schema({
  tipo: { type: String, enum: ["entrada", "salida"], required: true },
  fecha: { type: Date, default: Date.now },
  cantidad: { type: Number, required: true },
  motivo: { type: String, default: "" },
  producto: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Producto",
    required: true,
  },
  usuario: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Usuario",
    required: true,
  },
});

module.exports = mongoose.model(
  "MovimientoInventario",
  MovimientoInventarioSchema
);

const mongoose = require("mongoose");

const ProveedorSchema = new mongoose.Schema({
  nombre: { type: String, required: true },
  contacto: { type: String, default: "" },
  telefono: { type: String, default: "" },
  correo: { type: String, default: "" },
  direccion: { type: String, default: "" },
  tipo_producto: { type: String, default: "" },
});

module.exports = mongoose.model("Proveedor", ProveedorSchema);

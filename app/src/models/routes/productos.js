const express = require("express");
const router = express.Router();
const Producto = require("../models/Producto");

router.get("/", async (req, res) => {
  const productos = await Producto.find().lean();
  res.json(productos);
});

router.post("/", async (req, res) => {
  const producto = new Producto(req.body);
  await producto.save();
  res.status(201).json(producto);
});

router.delete("/:id", async (req, res) => {
  const eliminado = await Producto.findByIdAndDelete(req.params.id);
  if (!eliminado) return res.status(404).json({ error: "No encontrado" });
  res.json({ message: "Eliminado", id: eliminado._id });
});

module.exports = router;

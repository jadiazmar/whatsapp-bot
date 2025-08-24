import mongoose from "mongoose";
import Producto from "./models/Producto.js";

const run = async () => {
  await mongoose.connect("mongodb://127.0.0.1:27017/tienda");

  await Producto.deleteMany({}); // limpiar antes de insertar

  await Producto.insertMany([
    { nombre: "lapiz", precio: 500, stock: 100 },
    { nombre: "cuaderno", precio: 2500, stock: 50 },
    { nombre: "borrador", precio: 300, stock: 200 }
  ]);

  console.log("✅ Productos insertados");
  mongoose.disconnect();
};

run();

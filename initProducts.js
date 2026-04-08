const mongoose = require('mongoose');

mongoose.connect('mongodb://127.0.0.1:27017/whatsapp-bot')
    .then(() => console.log('Conectado a MongoDB'))
    .catch(err => console.log(err));

const ProductoSchema = new mongoose.Schema({
  nombre: String,
  precio: Number
});

const Producto = mongoose.model('Producto', ProductoSchema);

const productos = [
  { nombre: 'lapiz', precio: 1000 },
  { nombre: 'cuaderno', precio: 5000 },
  { nombre: 'borrador', precio: 800 }
];

async function insertarProductos() {
  await Producto.deleteMany({});
  await Producto.insertMany(productos);
  console.log('Productos insertados');
  mongoose.connection.close();
}

insertarProductos();
import { Client } from "whatsapp-web.js";
import qrcode from "qrcode-terminal";
import mongoose from "mongoose";
import Producto from "./models/Producto.js";

// 📌 Conexión a MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/tienda")
  .then(() => console.log("✅ Conectado a MongoDB"))
  .catch(err => console.error("❌ Error en MongoDB:", err));

const client = new Client();

// 📲 Generar QR para conectar el bot
client.on("qr", qr => {
  console.log("📲 Escanea este QR con tu WhatsApp");
  qrcode.generate(qr, { small: true });
});

client.on("ready", () => {
  console.log("🤖 Bot de WhatsApp listo!");
});

// 📌 Responder mensajes
client.on("message", async msg => {
  const texto = msg.body.toLowerCase();

  if (texto.includes("hola")) {
    msg.reply("👋 ¡Hola! Bienvenido a la tienda. ¿Qué estás buscando?");
  }
  else if (texto.includes("gracias")) {
    msg.reply("😊 Con gusto, estoy para ayudarte.");
  }
  else if (texto.startsWith("cotizar ")) {
    // 🔎 Normalizar texto (ignorar mayúsculas, acentos, etc.)
    function limpiarTexto(texto) {
      return texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
    }

    const nombre = limpiarTexto(texto.replace("cotizar ", "").trim());
    const productos = await Producto.find();

    // Buscar coincidencia aunque sea parcial
    const producto = productos.find(p => limpiarTexto(p.nombre).includes(nombre));

    if (producto) {
      msg.reply(`📦 *${producto.nombre}*\n💰 Precio: $${producto.precio}\n📦 Stock: ${producto.stock}`);
    } else {
      msg.reply("❌ Producto no encontrado.");
    }
  }
  else {
    msg.reply("🤖 No entendí bien... puedes saludarme o pedir una *cotización* escribiendo `cotizar producto`.");
  }
});

// 🚀 Inicializar bot
client.initialize();

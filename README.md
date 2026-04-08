# 🤖 WhatsApp Bot Cotizador con Node.js y MongoDB

Bot de WhatsApp desarrollado con Node.js que permite responder mensajes automáticamente y realizar cotizaciones de productos almacenados en MongoDB.

---

##  Características

*  Responde mensajes de WhatsApp en tiempo real
*  Comandos simples como `hola`, `cotizar lapiz`, etc.
*  Consulta productos desde base de datos (MongoDB)
*  Inicialización automática de productos
*  Fácil de escalar para pedidos y ventas reales

---

##  Tecnologías utilizadas

* Node.js
* MongoDB
* Mongoose
* whatsapp-web.js
* qrcode-terminal

---

##  Estructura del proyecto

```
whatsapp-bot/
│
├─ models/
│   └─ Producto.js
├─ index.js
├─ initProducts.js
├─ package.json
├─ package-lock.json
└─ node_modules/
```

---

##  Instalación

1. Clonar el repositorio:

```
git clone https://github.com/jadiazmar/whatsapp-bot.git
cd whatsapp-bot
```

2. Instalar dependencias:

```
npm install
```

---

##  Configuración de la base de datos

Asegúrate de tener MongoDB ejecutándose localmente:

```
mongod
```

Luego inicializa los productos:

```
npm run init-db
```

---

##  Ejecución del proyecto

```
npm start
```

Se generará un código QR en la consola.
<img width="492" height="569" alt="image" src="https://github.com/user-attachments/assets/a73efb5f-138b-4a67-bf9f-ed1cd4a0e78d" />


 Escanéalo con tu WhatsApp para activar el bot.

---

##  Ejemplos de uso

Envía mensajes como:

* `hola`
* `cotizar lapiz`
* `cotizar cuaderno`
* `gracias`

---

##  Funcionalidad principal

El bot identifica palabras clave en los mensajes y consulta la base de datos para responder con precios de productos.

---

##  Mejoras futuras

*  Sistema de pedidos
*  Integración con pagos
*  Panel de administración
*  Despliegue en servidor (24/7)

---

##  Nota sobre WhatsApp Web

Este proyecto utiliza una conexión no oficial a WhatsApp Web mediante la librería `whatsapp-web.js`, por lo que depende de una sesión activa escaneada mediante código QR.

##  Autor

**Julian Adolfo Diaz Marquez**
Desarrollador en formación enfocado en soluciones prácticas con Node.js y automatización.

---

##  Licencia

Este proyecto está bajo la licencia ISC.




// index.js - Request Header Parser Microservice
const express = require('express');
const app = express();
const cors = require('cors');

// Configuración
app.use(cors({ optionsSuccessStatus: 200 }));
app.use(express.static('public'));

// Ruta principal - página HTML
app.get('/', (req, res) => {
  res.sendFile(__dirname + '/views/index.html');
});

// Ruta API: /api/whoami
app.get('/api/whoami', (req, res) => {
  // 1. Obtener dirección IP
  // En FreeCodeCamp/Replit, la IP viene en este header
  const forwarded = req.headers['x-forwarded-for'];
  let ip;
  if (forwarded) {
    ip = forwarded.split(',')[0].trim(); // ← Toma solo la primera IP
  } else {
    ip = req.ip || req.socket.remoteAddress;
  }
  
  // 2. Obtener idioma preferido
  const language = req.headers['accept-language'];
  
  // 3. Obtener software/agente de usuario
  const software = req.headers['user-agent'];
  
  // Responder con objeto JSON
  res.json({
    ipaddress: ip,
    language: language,
    software: software
  });
});

// Iniciar servidor
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Request Header Parser escuchando en puerto ${PORT}`);
});
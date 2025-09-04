const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 3000;

app.use(cors());

let sensors = [
  { id: 1, ubicacion: "Sala Norte", temperatura: 24, humedad: 55 },
  { id: 2, ubicacion: "Laboratorio", temperatura: 22, humedad: 60 },
];

app.get("/sensors", (req, res) => {
  res.json(sensors);
});

app.get("/refresh", (req, res) => {
  sensors = sensors.map(s => ({
    ...s,
    temperatura: s.temperatura + (Math.random() * 2 - 1).toFixed(1),
    humedad: s.humedad + (Math.random() * 2 - 1).toFixed(1),
  }));
  res.json(sensors);
});

app.listen(PORT, () => {
  console.log(`Servidor IoT simulado corriendo en http://localhost:${PORT}`);
});

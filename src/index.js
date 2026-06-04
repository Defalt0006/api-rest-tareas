require("dotenv").config();
const express = require("express");
const tareasRouter = require("./routes/tareas.routes");

const app = express();
app.use(express.json()); // permite leer JSON en el cuerpo de las peticiones

// Ruta de salud para comprobar que el servidor responde
app.get("/", (req, res) => {
  res.json({ mensaje: "API de tareas funcionando", recursos: ["/tareas"] });
});

app.use("/tareas", tareasRouter);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor escuchando en http://localhost:${PORT}`);
});

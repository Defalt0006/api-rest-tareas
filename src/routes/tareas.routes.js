const express = require("express");
const router = express.Router();
const store = require("../store");

// GET /tareas  -> lista todas las tareas
router.get("/", (req, res) => {
  res.json(store.listar());
});

// GET /tareas/:id  -> una tarea por su id
router.get("/:id", (req, res) => {
  const tarea = store.obtener(Number(req.params.id));
  if (!tarea) return res.status(404).json({ error: "Tarea no encontrada" });
  res.json(tarea);
});

// POST /tareas  -> crea una tarea nueva
router.post("/", (req, res) => {
  const { titulo } = req.body;
  if (!titulo || typeof titulo !== "string") {
    return res.status(400).json({ error: "El campo 'titulo' es obligatorio" });
  }
  const tarea = store.crear(titulo);
  res.status(201).json(tarea);
});

// PUT /tareas/:id  -> actualiza una tarea existente
router.put("/:id", (req, res) => {
  const tarea = store.actualizar(Number(req.params.id), req.body);
  if (!tarea) return res.status(404).json({ error: "Tarea no encontrada" });
  res.json(tarea);
});

// DELETE /tareas/:id  -> elimina una tarea
router.delete("/:id", (req, res) => {
  const ok = store.eliminar(Number(req.params.id));
  if (!ok) return res.status(404).json({ error: "Tarea no encontrada" });
  res.status(204).send();
});

module.exports = router;

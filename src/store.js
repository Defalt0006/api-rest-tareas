// Almacén de datos en memoria.
// En un proyecto real, esto se reemplazaría por una base de datos como PostgreSQL.
let tareas = [
  { id: 1, titulo: "Aprender Node.js", completada: true },
  { id: 2, titulo: "Construir una API REST", completada: false },
];
let siguienteId = 3;

function listar() {
  return tareas;
}

function obtener(id) {
  return tareas.find((t) => t.id === id);
}

function crear(titulo) {
  const tarea = { id: siguienteId++, titulo, completada: false };
  tareas.push(tarea);
  return tarea;
}

function actualizar(id, datos) {
  const tarea = obtener(id);
  if (!tarea) return null;
  if (datos.titulo !== undefined) tarea.titulo = datos.titulo;
  if (datos.completada !== undefined) tarea.completada = datos.completada;
  return tarea;
}

function eliminar(id) {
  const antes = tareas.length;
  tareas = tareas.filter((t) => t.id !== id);
  return tareas.length < antes;
}

module.exports = { listar, obtener, crear, actualizar, eliminar };

# Demo · API REST con Node.js y Express

API REST sencilla que gestiona una lista de tareas (CRUD completo). Proyecto de
demostración para mostrar fundamentos de backend: rutas, métodos HTTP, validación
y respuestas en JSON.

## Tecnologías
- Node.js
- Express
- dotenv (variables de entorno)

> El almacenamiento es en memoria para que el proyecto corra sin configurar nada.
> En un proyecto real se reemplazaría por una base de datos como PostgreSQL.

## Cómo ejecutarlo
```bash
npm install
cp .env.example .env
npm start
```
El servidor queda en `http://localhost:3000`.

## Endpoints

| Método | Ruta          | Descripción              |
|--------|---------------|--------------------------|
| GET    | /tareas       | Lista todas las tareas   |
| GET    | /tareas/:id   | Obtiene una tarea        |
| POST   | /tareas       | Crea una tarea           |
| PUT    | /tareas/:id   | Actualiza una tarea      |
| DELETE | /tareas/:id   | Elimina una tarea        |

## Ejemplo
```bash
# Crear una tarea
curl -X POST http://localhost:3000/tareas \
  -H "Content-Type: application/json" \
  -d '{"titulo":"Mi primera tarea"}'
```

## Autor
José Antonio Soto Castrejón

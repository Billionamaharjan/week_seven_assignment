# Collaborative To-Do List REST API

A Node.js, Express, and Mongoose REST API for managing collaborative to-do tasks with persistent MongoDB storage, input validation, RESTful status codes, and centralized error handling.

## Project Structure
- `server.js` — Express application entry point, JSON parser middleware, route mounting, and database connection bootstrap.
- `config/db.js` — Mongoose connection helper reading `MONGODB_URI` from environment variables.
- `models/Task.js` — Mongoose schema defining `id`, `title`, `description`, `isCompleted`, `dueDate`, `createdAt`, and `updatedAt`.
- `routes/taskRoutes.js` — RESTful endpoints for `POST`, `GET`, `GET /:id`, `PUT/PATCH /:id`, and `DELETE /:id`.
- `middleware/errorHandler.js` — Global error-handling middleware returning `500 Internal Server Error` without leaking stack traces.
- `postman/Todo-API.postman_collection.json` — Exported Postman collection covering CRUD operations.
- `api.http` — HTTP client requests for quick testing in VS Code.
- `DATABASE_SETUP.md` — Environment variable and database setup guide.

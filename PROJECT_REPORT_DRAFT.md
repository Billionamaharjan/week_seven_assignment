# Project Report: Collaborative To-Do List REST API

> **Note:** Replace placeholders (`[Your Name]`, `[Course Code & Title]`, `[Submission Date]`, `[https://github.com/your-username/your-repo]`, and `[Insert Screenshot]`) before converting this draft to a 5–6 page final submission (including cover page) with embedded screenshots.

---

## Cover Page
- **Title:** Design and Implementation of a Collaborative To-Do List REST API
- **Course:** [Course Code & Title]
- **Institution:** International American University (IAU)
- **Author:** [Your Name]
- **Date:** [Submission Date]
- **Public GitHub Repository:** [https://github.com/your-username/your-repo]

---

## 1. Introduction
Modern collaborative task management applications rely on predictable, stateless HTTP interfaces backed by persistent storage so multiple clients can create, inspect, update, and remove shared items reliably. Representational State Transfer (REST) architectural principles standardize resource naming, HTTP methods, and response status codes to decouple clients from server-side persistence logic (Fielding, 2000).

This project implements a RESTful API for a collaborative To-Do List application using Node.js, Express, and MongoDB via Mongoose. The system enforces schema validation, supports query filtering on task completion status, handles missing or malformed inputs with explicit HTTP status codes (`400` and `404`), and isolates unexpected runtime errors behind a centralized middleware layer that returns `500 Internal Server Error` responses without exposing internal stack traces.

---

## 2. Implementation Details
### 2.1 Database Schema & Persistence
The application connects to MongoDB through `config/db.js` using `mongoose.connect()` and environment variables loaded via `dotenv`. The `Task` model (`models/Task.js`) defines:
- `id`: Auto-generated MongoDB `ObjectId` exposed as a string `id` field in JSON output.
- `title`: Required string, trimmed, with a maximum length of 100 characters.
- `description`: Optional trimmed string defaulting to `""`.
- `isCompleted`: Boolean defaulting to `false`.
- `dueDate`: Optional `Date` field defaulting to `null`.
- `createdAt` and `updatedAt`: Automatic timestamps managed by Mongoose (`timestamps: true`).

`[Insert Screenshot: models/Task.js and config/db.js in VS Code]`

### 2.2 REST API Endpoints & Middleware
`server.js` registers `express.json()` to parse incoming JSON request bodies, mounts `taskRoutes` at `/api/tasks`, and attaches `errorHandler` (`middleware/errorHandler.js`) as the final error-handling middleware:
- `POST /api/tasks`: Validates `title` and optional fields; returns `400 Bad Request` on invalid input or `201 Created` with the created task.
- `GET /api/tasks`: Returns all tasks (`200 OK`) and filters by `?completed=true` or `?completed=false` when provided.
- `GET /api/tasks/:id`: Validates the identifier and returns `200 OK` with the task or `404 Not Found` if absent.
- `PUT /api/tasks/:id` and `PATCH /api/tasks/:id`: Validates updates before saving; returns `200 OK` with the updated task or `404 Not Found` if missing.
- `DELETE /api/tasks/:id`: Removes the task by ID and returns `204 No Content` (or `404 Not Found` if absent).

`[Insert Screenshot: routes/taskRoutes.js and middleware/errorHandler.js in VS Code]`

---

## 3. Results
Each endpoint and error path was tested against the running Express server connected to MongoDB:
- Creating a valid task returned HTTP `201 Created` with auto-generated `id`, `isCompleted: false`, and timestamps.
- Submitting a request missing `title` returned HTTP `400 Bad Request` with a clear JSON error message.
- Querying `GET /api/tasks` and `GET /api/tasks?completed=true` returned HTTP `200 OK` with matching records.
- Requesting or modifying a non-existent task ID returned HTTP `404 Not Found`, while valid `PATCH`/`PUT` updates returned `200 OK` and `DELETE` returned `204 No Content`.
- Triggering an unhandled runtime error returned HTTP `500 Internal Server Error` with a safe JSON message and no stack trace.

`[Insert Screenshot: Postman or HTTP Client requests/responses and MongoDB persisted documents]`

---

## 4. Conclusion
The completed REST API fulfills the core architectural requirements for persistent task storage, input validation, RESTful routing, status code signaling, and safe error handling. Separating configuration, models, routes, and error middleware keeps the codebase maintainable and straightforward to extend with authentication, team membership, or real-time collaboration features in future iterations.

---

## References
Fielding, R. T. (2000). *Architectural styles and the design of network-based software architectures* (Doctoral dissertation, University of California, Irvine). https://ics.uci.edu/~fielding/pubs/dissertation/top.htm

MongoDB, Inc. (n.d.). *Mongoose documentation*. https://mongoosejs.com/docs/

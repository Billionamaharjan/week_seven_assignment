# Database Setup Proof

## 1. Environment Variables
Create a `.env` file in the project root based on `.env.example`:

```env
PORT=3000
MONGODB_URI=mongodb+srv://<db_username>:<db_password>@cluster0.wiprmxb.mongodb.net/todo_collaborative?retryWrites=true&w=majority
```

- `PORT`: The local port Express listens on (defaults to `3000`).
- `MONGODB_URI`: Your MongoDB Atlas connection string (or local MongoDB URI such as `mongodb://127.0.0.1:27017/todo_collaborative`). Replace `<db_username>` and `<db_password>` with your database user credentials.

## 2. MongoDB Atlas Setup Steps
1. Create a free M0 cluster in MongoDB Atlas.
2. Add your client IP address under **Network Access** (or allow access for testing).
3. Create a database user with read/write privileges and copy the `mongodb+srv://` connection string.
4. Paste the URI into `.env` and set the database name to `todo_collaborative`.

## 3. Running & Verifying the Connection
1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the server:
   ```bash
   npm start
   ```
3. Confirm the console logs `Connected to MongoDB` and `Server running on http://localhost:3000`, then test `POST /api/tasks` and verify the persisted document in MongoDB Atlas Data Explorer or MongoDB Compass.

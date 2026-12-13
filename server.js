require('dotenv').config();
const express = require('express');
const connectDB = require('./config/db');
const taskRoutes = require('./routes/taskRoutes');
const errorHandler = require('./middleware/errorHandler');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Endpoint to intentionally test global 500 error handling without leaking stack traces
app.get('/api/test-error', (req, res, next) => {
  next(new Error('Simulated database drop or runtime crash'));
});

app.use('/api/tasks', taskRoutes);

// Global error-handling middleware (registered after routes)
app.use(errorHandler);

connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Failed to connect to database:', err.message);
    process.exit(1);
  });

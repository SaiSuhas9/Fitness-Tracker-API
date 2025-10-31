const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const workoutRoutes = require('./routes/workouts.js');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/workout', workoutRoutes);

// Root route
app.get('/', (req, res) => {
  res.send('🏋️ Fitness Tracker API is running!');
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

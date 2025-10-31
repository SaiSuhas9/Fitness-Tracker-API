const express = require('express');
const router = express.Router();

// Temporary in-memory array (acts like a database)
let workouts = [];

// ✅ GET all workouts
router.get('/', (req, res) => {
  res.status(200).json(workouts);
});

// ✅ POST new workout
router.post('/', (req, res) => {
  const { date, exercise, duration, caloriesBurned, notes } = req.body;

  if (!date || !exercise || !duration || !caloriesBurned) {
    return res.status(400).json({ message: 'Please fill all required fields!' });
  }

  const newWorkout = {
    id: workouts.length + 1,
    date,
    exercise,
    duration,
    caloriesBurned,
    notes
  };

  workouts.push(newWorkout);
  res.status(201).json({ message: 'Workout added successfully!', data: newWorkout });
});

// ✅ PUT (update) workout by ID
router.put('/:id', (req, res) => {
  const { id } = req.params;
  const index = workouts.findIndex(w => w.id === parseInt(id));

  if (index === -1) {
    return res.status(404).json({ message: 'Workout not found!' });
  }

  workouts[index] = { ...workouts[index], ...req.body };
  res.status(200).json({ message: 'Workout updated successfully!', data: workouts[index] });
});

// ✅ DELETE workout by ID
router.delete('/:id', (req, res) => {
  const { id } = req.params;
  const index = workouts.findIndex(w => w.id === parseInt(id));

  if (index === -1) {
    return res.status(404).json({ message: 'Workout not found!' });
  }

  workouts.splice(index, 1);
  res.status(200).json({ message: 'Workout deleted successfully!' });
});

module.exports = router;

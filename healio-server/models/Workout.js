import mongoose from 'mongoose';

const exerciseSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  sets: {
    type: Number,
    min: 1
  },
  reps: {
    type: Number,
    min: 1
  },
  weight: {
    type: Number,
    min: 0       // 0 = bodyweight exercise
  }
}, { _id: false }); // sub-docs don't need their own _id

const workoutSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  date: {
    type: String,
    required: true
  },
  exercises: {
    type: [exerciseSchema],
    default: []
  },
  notes: {
    type: String,
    trim: true
  }
}, { timestamps: true });

// Index for fast querying of a user's workouts
workoutSchema.index({ userId: 1, date: -1 });

export default mongoose.model('Workout', workoutSchema);
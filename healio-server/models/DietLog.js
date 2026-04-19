import mongoose from 'mongoose';

const macrosSchema = new mongoose.Schema({
  protein: { type: Number, min: 0 },   // grams
  carbs:   { type: Number, min: 0 },   // grams
  fats:    { type: Number, min: 0 },   // grams
  calories:{ type: Number, min: 0 }
}, { _id: false });

const dietLogSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  date: {
    type: String,
    required: true
  },
  description: {
    type: String,
    trim: true
    // e.g. "2 eggs, oats with banana, grilled chicken with rice"
    // AI reads this to estimate macros
  },
  waterIntake: {
    type: Number,
    min: 0    // in liters
  },
  macros: {
    type: macrosSchema,
    default: null   // null until AI fills it in
  }
}, { timestamps: true });

// One diet log per user per day
dietLogSchema.index({ userId: 1, date: 1 }, { unique: true });

export default mongoose.model('DietLog', dietLogSchema);
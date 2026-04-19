import mongoose from "mongoose";

const healthLogSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    date: {
      type: String, // "YYYY-MM-DD"
      required: true,
    },

    sleepHours: {
      type: Number,
      min: 0,
      max: 24,
    },

    sleepQuality: {
      type: Number, // scale 1–5
      min: 1,
      max: 5,
    },

    energy: {
      type: Number, // scale 1–5
      min: 1,
      max: 5,
    },

    mood: {
      type: Number, // scale 1–5
      min: 1,
      max: 5,
    },

    soreness: {
      type: Number, // scale 1–5 (higher = more sore)
      min: 1,
      max: 5,
    },
  },
  { timestamps: true }
);

// 🔥 Prevent duplicate logs per day
healthLogSchema.index({ userId: 1, date: 1 }, { unique: true });

export default mongoose.model("HealthLog", healthLogSchema);
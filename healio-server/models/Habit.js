import mongoose from 'mongoose';
import { CATEGORIES, IMPACT_LEVELS } from "../config/constants.js";

const habitSchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },

        name: {
            type : String,
            required: true,
            trim: true,
        },

        category: {
            type: String,
            enum: CATEGORIES,
            required: true,
        },

        impact: {
            type: String,
            enum: IMPACT_LEVELS,
            default: "Medium",
        },

        frequency: {
            type: String,
            enum: FREQUENCIES,
            required: true,
        },

        bestTime: {
            type: String,
        },
    },
    { timestamps: true }
);

export default mongoose.model("Habit", habitSchema);
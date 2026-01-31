import mongoose from "mongoose";

/* ================= ROUND SCHEMA ================= */

const roundSchema = new mongoose.Schema({
  roundId: {
    type: Number,
    required: true
  },
  type: {
    type: String,
    required: true
  },
  name: {
    type: String,
    required: true
  },
  status: {
    type: String,
    enum: ["pending", "completed"],
    default: "pending"
  },
  score: {
    type: Number,
    default: 0
  }
});

/* ================= INTERVIEW SCHEMA ================= */

const interviewSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    role: {
      type: String,
      required: true
    },

    rounds: [roundSchema],

    currentRound: {
      type: Number,
      default: 1
    },

    completed: {
      type: Boolean,
      default: false
    },

    // ✅ ADDED DECISION FIELD
    decision: {
      type: String,
      enum: ["pending", "selected", "rejected"],
      default: "pending"
    }
  },
  { timestamps: true }
);

/* ================= EXPORT ================= */

export default mongoose.model("Interview", interviewSchema);

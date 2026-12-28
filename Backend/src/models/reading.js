
const mongoose = require("mongoose");

const readingSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    date: {
      type: String,
      required: true,
    },

    slot: {
      type: String,
      required: true,
      enum: [
        "fasting",
        "breakfast",
        "lunch",
        "dinner",
      ],
    },

    value: {
      type: Number,
      required: true,
      min: 40,
      max: 600,
      validate: {
        validator: Number.isInteger,
        message: "Glucose value must be a whole number.",
      },
    },
  },
  {
    timestamps: true,
  }
);

readingSchema.index(
  { userId: 1, date: 1, slot: 1 },
  { unique: true }
);

module.exports = mongoose.model("Reading", readingSchema);


const Reading = require("../models/reading");

const allowedSlots = [
  "fasting",
  "breakfast",
  "lunch",
  "dinner",
];

function isValidDate(date) {
  if (
    typeof date !== "string" ||
    !/^\d{4}-\d{2}-\d{2}$/.test(date)
  ) {
    return false;
  }

  const parsed = new Date(`${date}T00:00:00Z`);

  return (
    !Number.isNaN(parsed.getTime()) &&
    parsed.toISOString().slice(0, 10) === date
  );
}

function isFutureDate(date) {
  const today = new Date().toLocaleDateString("en-CA");
  return date > today;
}

// 1. ADD READING
exports.addReading = async (req, res) => {
  try {
    const { date, slot, value } = req.body;

    if (value === undefined || value === null || value === "") {
      return res.status(400).json({
        message: "Please enter a glucose value.",
      });
    }

    const glucose = Number(value);

    if (
      !Number.isInteger(glucose) ||
      glucose < 40 ||
      glucose > 600
    ) {
      return res.status(400).json({
        message: "Value must be between 40 and 600 mg/dl.",
      });
    }

    if (!isValidDate(date)) {
      return res.status(400).json({
        message: "Please enter a valid date.",
      });
    }

    if (isFutureDate(date)) {
      return res.status(400).json({
        message: "Date cannot be in the future.",
      });
    }

    if (!allowedSlots.includes(slot)) {
      return res.status(400).json({
        message: "Please select a valid time slot.",
      });
    }

    const existing = await Reading.findOne({
      userId: req.userId,
      date,
      slot,
    });

    if (existing) {
      return res.status(409).json({
        message: `You already have a ${slot} reading for this date.`,
      });
    }

    const count = await Reading.countDocuments({
      userId: req.userId,
      date,
    });

    if (count >= 4) {
      return res.status(400).json({
        message: "You can add only 4 readings per day.",
      });
    }

    const reading = await Reading.create({
      userId: req.userId,
      date,
      slot,
      value: glucose,
    });

    return res.status(201).json({
      success: true,
      message: "Reading added successfully.",
      reading,
    });

  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        message: `You already have a ${req.body.slot} reading for this date.`,
      });
    }

    console.error("Add Reading Error:", error);

    return res.status(500).json({
      message: "Unable to add reading.",
    });
  }
};


// 2. GET ALL READINGS
exports.getReadings = async (req, res) => {
  try {
    const readings = await Reading.find({
      userId: req.userId,
    }).sort({
      date: -1,
      createdAt: -1,
    });

    return res.status(200).json({
      success: true,
      total: readings.length,
      readings,
    });

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: "Unable to fetch readings.",
    });
  }
};


// 3. GET SINGLE READING
exports.getReadingById = async (req, res) => {
  try {
    const reading = await Reading.findOne({
      _id: req.params.id,
      userId: req.userId,
    });

    if (!reading) {
      return res.status(404).json({
        message: "Reading not found.",
      });
    }

    return res.status(200).json({
      success: true,
      reading,
    });

  } catch (error) {
    return res.status(400).json({
      message: "Invalid reading ID.",
    });
  }
};


// 4. UPDATE READING
exports.updateReading = async (req, res) => {
  try {
    const { date, slot, value } = req.body;

    if (value === undefined || value === null || value === "") {
      return res.status(400).json({
        message: "Please enter a glucose value.",
      });
    }

    const glucose = Number(value);

    if (
      !Number.isInteger(glucose) ||
      glucose < 40 ||
      glucose > 600
    ) {
      return res.status(400).json({
        message: "Value must be between 40 and 600 mg/dl.",
      });
    }

    if (!isValidDate(date) || isFutureDate(date)) {
      return res.status(400).json({
        message: "Date cannot be in the future.",
      });
    }

    if (!allowedSlots.includes(slot)) {
      return res.status(400).json({
        message: "Please select a valid time slot.",
      });
    }

    const duplicate = await Reading.findOne({
      userId: req.userId,
      date,
      slot,
      _id: { $ne: req.params.id },
    });

    if (duplicate) {
      return res.status(409).json({
        message: `You already have a ${slot} reading for this date.`,
      });
    }

    const reading = await Reading.findOneAndUpdate(
      {
        _id: req.params.id,
        userId: req.userId,
      },
      {
        date,
        slot,
        value: glucose,
      },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!reading) {
      return res.status(404).json({
        message: "Reading not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Reading updated successfully.",
      reading,
    });

  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        message: "A reading already exists for this slot and date.",
      });
    }

    return res.status(500).json({
      message: "Unable to update reading.",
    });
  }
};


// 5. DELETE READING
exports.deleteReading = async (req, res) => {
  try {
    const reading = await Reading.findOneAndDelete({
      _id: req.params.id,
      userId: req.userId,
    });

    if (!reading) {
      return res.status(404).json({
        message: "Reading not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Reading deleted successfully.",
    });

  } catch (error) {
    return res.status(400).json({
      message: "Invalid reading ID.",
    });
  }
};

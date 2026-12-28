
const mongoose = require("mongoose");
const Reading = require("../models/reading");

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

// Reusable report function
async function generateReport(userId, startDate, endDate) {

  const result = await Reading.aggregate([
    {
      $match: {
        userId: new mongoose.Types.ObjectId(userId),

        date: {
          $gte: startDate,
          $lt: endDate,
        },
      },
    },
    {
      $group: {
        _id: null,

        highest: { $max: "$value" },
        lowest: { $min: "$value" },
        average: { $avg: "$value" },
        totalReadings: { $sum: 1 },
      },
    },
  ]);

  if (result.length === 0) {
    return {
      highest: null,
      lowest: null,
      average: null,
      totalReadings: 0,
    };
  }

  const report = result[0];

  return {
    highest: report.highest,
    lowest: report.lowest,
    average: Number(report.average.toFixed(1)),
    totalReadings: report.totalReadings,
  };
}


// 1. DAILY REPORT
exports.getDailyReport = async (req, res) => {
  try {
    const { date } = req.query;

    if (!isValidDate(date)) {
      return res.status(400).json({
        message: "Please select a valid date.",
      });
    }

    const nextDate = new Date(
      `${date}T00:00:00Z`
    );

    nextDate.setUTCDate(nextDate.getUTCDate() + 1);

    const endDate = nextDate.toISOString().slice(0, 10);

    const stats = await generateReport(
      req.userId,
      date,
      endDate
    );

    const readings = await Reading.find({
      userId: req.userId,
      date,
    }).sort({
      slot: 1,
    });

    return res.status(200).json({
      success: true,
      reportType: "Daily",
      date,
      ...stats,
      readings,
    });

  } catch (error) {
    console.error("Daily Report Error:", error);

    return res.status(500).json({
      message: "Unable to generate daily report.",
    });
  }
};


// 2. MONTH-TO-DATE REPORT
exports.getMonthToDateReport = async (req, res) => {
  try {
    const { date } = req.query;

    if (!isValidDate(date)) {
      return res.status(400).json({
        message: "Please select a valid date.",
      });
    }

    const startDate = `${date.slice(0, 7)}-01`;

    const nextDate = new Date(`${date}T00:00:00Z`);
    nextDate.setUTCDate(nextDate.getUTCDate() + 1);

    const endDate = nextDate.toISOString().slice(0, 10);

    const stats = await generateReport(
      req.userId,
      startDate,
      endDate
    );

    return res.status(200).json({
      success: true,
      reportType: "Month-to-date",
      startDate,
      endDate: date,
      ...stats,
    });

  } catch (error) {
    console.error("MTD Report Error:", error);

    return res.status(500).json({
      message: "Unable to generate month-to-date report.",
    });
  }
};


// 3. PREVIOUS MONTH REPORT
exports.getMonthlyReport = async (req, res) => {
  try {
    const { date } = req.query;

    if (!isValidDate(date)) {
      return res.status(400).json({
        message: "Please select a valid date.",
      });
    }

    const selectedDate = new Date(
      `${date}T00:00:00Z`
    );

    const firstDayPreviousMonth = new Date(
      Date.UTC(
        selectedDate.getUTCFullYear(),
        selectedDate.getUTCMonth() - 1,
        1
      )
    );

    const firstDayCurrentMonth = new Date(
      Date.UTC(
        selectedDate.getUTCFullYear(),
        selectedDate.getUTCMonth(),
        1
      )
    );

    const startDate = firstDayPreviousMonth
      .toISOString()
      .slice(0, 10);

    const endExclusive = firstDayCurrentMonth
      .toISOString()
      .slice(0, 10);

    const lastDay = new Date(
      firstDayCurrentMonth.getTime() - 86400000
    ).toISOString().slice(0, 10);

    const stats = await generateReport(
      req.userId,
      startDate,
      endExclusive
    );

    return res.status(200).json({
      success: true,
      reportType: "Previous month",
      startDate,
      endDate: lastDay,
      ...stats,
    });

  } catch (error) {
    console.error("Monthly Report Error:", error);

    return res.status(500).json({
      message: "Unable to generate monthly report.",
    });
  }
};

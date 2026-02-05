const express = require("express");
const Measurement = require("../models/Measurement");

const router = express.Router();

/**
 * GET time-series data
 * /api/measurements?field=field1&start_date=2025-01-01&end_date=2025-01-10
 */
router.get("/", async (req, res) => {
  try {
    const { field, start_date, end_date } = req.query;

    // validation
    if (!field || !start_date || !end_date) {
      return res.status(400).json({
        error: "field, start_date and end_date are required"
      });
    }

    if (!["field1", "field2", "field3"].includes(field)) {
      return res.status(400).json({ error: "Invalid field name" });
    }

    const start = new Date(start_date);
    const end = new Date(end_date);

    if (isNaN(start) || isNaN(end)) {
      return res.status(400).json({ error: "Invalid date format" });
    }

    const data = await Measurement.find({
      timestamp: {
        $gte: start,
        $lte: end
      }
    })
      .select(`timestamp ${field}`)
      .sort({ timestamp: 1 });

    if (data.length === 0) {
      return res.status(404).json({ error: "No data in this range" });
    }

    res.json(data);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;
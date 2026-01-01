import express from "express";
import AQIHistory from "../models/aqiHistory.model.js";

const router = express.Router();

// GET /aqi/history
router.get("/aqi/history", async (req, res) => {
  const { from, to, days, page = 1, limit = 10 } = req.query;

  try {
    let query = {};

    // Date range filter
    if (from || to) {
      query.recordedAt = {};

      if (from) {
        query.recordedAt.$gte = new Date(from);
      }

      if (to) {
        const toDate = new Date(to);
        toDate.setHours(23, 59, 59, 999);
        query.recordedAt.$lte = toDate;
      }
    }
    // Days filter
    else {
      const pastDays = Number(days) || 7;
      const fromDate = new Date();
      fromDate.setDate(fromDate.getDate() - pastDays);

      query.recordedAt = { $gte: fromDate };
    }

    const pageNumber = Number(page);
    const pageSize = Number(limit);
    const skip = (pageNumber - 1) * pageSize;

    const totalRecords = await AQIHistory.countDocuments(query);

    const records = await AQIHistory.find(query)
      .sort({ recordedAt: -1 })
      .skip(skip)
      .limit(pageSize);

    res.json({
      meta: {
        totalRecords,
        currentPage: pageNumber,
        totalPages: Math.ceil(totalRecords / pageSize),
        limit: pageSize
      },
      data: records
    });

  } catch (err) {
    res.status(500).json({
      error: "Failed to fetch AQI history",
      details: err.message
    });
  }
});

export default router;

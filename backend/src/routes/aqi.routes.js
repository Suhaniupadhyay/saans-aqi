import express from "express";
import { fetchAQIData } from "../services/aqi.service.js";
import AQIHistory from "../models/aqiHistory.model.js";

const router = express.Router();

// GET /aqi (LIVE AQI)
router.get("/aqi", async (req, res) => {
  const lat = 28.6139;
  const lon = 77.2090;

  try {
    const aqiData = await fetchAQIData(lat, lon);

    // Save AQI snapshot
    await AQIHistory.create({
      location: aqiData.city.name,
      aqi: aqiData.aqi,
      pollutants: aqiData.iaqi
    });

    res.json({
      location: aqiData.city.name,
      aqi: aqiData.aqi,
      pollutants: aqiData.iaqi,
      time: aqiData.time.s,
      source: "AQICN"
    });

  } catch (err) {
    res.status(500).json({
      error: "Failed to fetch AQI data",
      details: err.message
    });
  }
});

export default router;

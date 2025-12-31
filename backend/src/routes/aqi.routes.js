import express from "express";
import { fetchAQIData } from "../services/aqi.service.js";

const router = express.Router();

// AQI Route
router.get("/aqi", async (req, res) => {
  const lat = 28.6139;
  const lon = 77.2090;

  try {
    const data = await fetchAQIData(lat, lon);

    res.json({
      location: data.city.name,
      aqi: data.aqi,
      pollutants: data.iaqi,
      time: data.time.s,
      source: "AQICN"
    });
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch AQI data" });
  }
});
export default router;

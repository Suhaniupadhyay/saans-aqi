import express from "express";
import { fetchAQIData } from "../services/aqi.service.js";
import { calculateSaansImpact } from "../services/saans.logic.js";

const router = express.Router();

// SAANS Score Route
router.get("/saans-score", async (req, res) => {
  console.log("SAANS ROUTE HIT");

  const lat = 28.6139;
  const lon = 77.2090;

  const profile = {
    age: Number(req.query.age) || 30,
    asthma: req.query.asthma === "true",
    smoker: req.query.smoker === "true",
    exposureHours: Number(req.query.hours) || 0
  };

  try {
    const data = await fetchAQIData(lat, lon);

    console.log("AQI DATA KEYS:", Object.keys(data));
    console.log("POLLUTANTS (iaqi):", data.iaqi);

    const impact = calculateSaansImpact(
      data.aqi,
      data.iaqi,
      profile
    );

    res.json({
      location: data.city.name,
      aqi: data.aqi,
      pollutants: data.iaqi, 
      profile,
      healthImpact: impact,
      saansScore: impact.saansScore,
      message:
        impact.saansScore < 40
          ? "High health risk today. Avoid outdoor exposure."
          : impact.saansScore < 70
          ? "Moderate risk. Limit prolonged outdoor activity."
          : "Air quality is relatively safe today."
    });

  } catch (err) {
    console.error("SAANS SCORE ERROR:", err.message);
    res.status(500).json({
      error: "Failed to calculate SAANS score",
      details: err.message
    });
  }
});

export default router;

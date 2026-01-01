import express from "express";
import { fetchAQIData } from "../services/aqi.service.js";
import { calculateSaansImpact } from "../services/saans.logic.js";

const router = express.Router();

router.get("/route-aqi", async (req, res) => {
  const {
    fromLat, fromLng,
    toLat, toLng,
    age, asthma, smoker, hours
  } = req.query;

  const profile = {
    age: Number(age) || 30,
    asthma: asthma === "true",
    smoker: smoker === "true",
    exposureHours: Number(hours) || 1
  };

  const steps = 5;
  let samples = [];
  let aqiValues = [];

  try {
    for (let i = 0; i <= steps; i++) {
      const lat =
        Number(fromLat) +
        (i * (Number(toLat) - Number(fromLat))) / steps;

      const lng =
        Number(fromLng) +
        (i * (Number(toLng) - Number(fromLng))) / steps;

      const data = await fetchAQIData(lat, lng);

      samples.push({
        lat,
        lng,
        aqi: data.aqi,
        pollutants: data.iaqi
      });

      aqiValues.push(data.aqi);
    }

    const worstAQI = Math.max(...aqiValues);
    const avgAQI =
      Math.round(aqiValues.reduce((a, b) => a + b, 0) / aqiValues.length);

    const worstSample =
      samples.find(s => s.aqi === worstAQI);

    const impact = calculateSaansImpact(
      worstAQI,
      worstSample.pollutants,
      profile
    );

    res.json({
      route: {
        from: { fromLat, fromLng },
        to: { toLat, toLng }
      },
      summary: {
        averageAQI: avgAQI,
        worstAQI,
        saansScore: impact.saansScore
      },
      healthImpact: impact,
      samples
    });

  } catch (err) {
    res.status(500).json({
      error: "Failed to calculate route AQI",
      details: err.message
    });
  }
});

export default router;

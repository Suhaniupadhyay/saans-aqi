import express from "express";
import { fetchAQIData } from "../services/aqi.service.js";

const router = express.Router();

async function analyzeRoute(points) {
  let total = 0;
  let worst = 0;

  for (const p of points) {
    const data = await fetchAQIData(p.lat, p.lng);
    total += data.aqi;
    worst = Math.max(worst, data.aqi);
  }

  return {
    averageAQI: Math.round(total / points.length),
    worstAQI: worst
  };
}

function generatePoints(fromLat, fromLng, toLat, toLng, steps = 5) {
  const pts = [];
  for (let i = 0; i <= steps; i++) {
    pts.push({
      lat: fromLat + (i * (toLat - fromLat)) / steps,
      lng: fromLng + (i * (toLng - fromLng)) / steps
    });
  }
  return pts;
}

router.get("/route-cleanest", async (req, res) => {
  const { fromLat, fromLng, toLat, toLng } = req.query;

  try {
    const offset = 0.01;

    const routes = [
      {
        type: "direct",
        points: generatePoints(+fromLat, +fromLng, +toLat, +toLng)
      },
      {
        type: "north",
        points: generatePoints(+fromLat + offset, +fromLng, +toLat + offset, +toLng)
      },
      {
        type: "south",
        points: generatePoints(+fromLat - offset, +fromLng, +toLat - offset, +toLng)
      }
    ];

    for (const r of routes) {
      r.summary = await analyzeRoute(r.points);
    }

    const cleanest = routes.reduce((best, r) =>
      r.summary.averageAQI < best.summary.averageAQI ? r : best
    );

    res.json({
      cleanestRoute: cleanest,
      allRoutes: routes
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;

import { generateRoutePoints } from "../utils/route.utils.js";
import { fetchAQIData } from "./aqi.service.js";

async function analyzeRouteAQI(points) {
  let totalAQI = 0;
  let worstAQI = 0;
  const readings = [];

  for (const point of points) {
    const data = await fetchAQIData(point.lat, point.lng);
    readings.push(data.aqi);
    totalAQI += data.aqi;
    worstAQI = Math.max(worstAQI, data.aqi);
  }

  return {
    readings,
    summary: {
      averageAQI: Math.round(totalAQI / points.length),
      worstAQI
    }
  };
}

export async function findCleanestRoute({
  fromLat,
  fromLng,
  toLat,
  toLng,
  samples = 6
}) {
  const offset = 0.01;

  const routesConfig = [
    {
      type: "direct",
      points: generateRoutePoints(fromLat, fromLng, toLat, toLng, samples)
    },
    {
      type: "north",
      points: generateRoutePoints(
        fromLat + offset,
        fromLng,
        toLat + offset,
        toLng,
        samples
      )
    },
    {
      type: "south",
      points: generateRoutePoints(
        fromLat - offset,
        fromLng,
        toLat - offset,
        toLng,
        samples
      )
    }
  ];

  const routes = [];

  for (const route of routesConfig) {
    const analysis = await analyzeRouteAQI(route.points);

    routes.push({
      type: route.type,
      points: route.points,
      pointCount: route.points.length,
      aqiReadings: analysis.readings,
      summary: analysis.summary
    });
  }

  const cleanestRoute = routes.reduce((best, current) =>
    current.summary.averageAQI < best.summary.averageAQI ? current : best
  );

  return {
    cleanestRoute,
    allRoutes: routes
  };
}

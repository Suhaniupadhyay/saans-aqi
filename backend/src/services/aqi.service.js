import axios from "axios";

// =======================
// AQI Fetching Service
// =======================
export async function fetchAQIData(lat, lon) {
  const url = `https://api.waqi.info/feed/geo:${lat};${lon}/?token=${process.env.AQICN_TOKEN}`;

  const response = await axios.get(url);

  if (!response.data || response.data.status !== "ok") {
    throw new Error("AQI data unavailable");
  }

  return response.data.data;
}

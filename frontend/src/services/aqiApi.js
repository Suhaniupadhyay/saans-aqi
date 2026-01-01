const API_BASE_URL = "http://localhost:8080"; 
// later replace with Render URL

export async function fetchAQI() {
  const res = await fetch(`${API_BASE_URL}/aqi`);
  if (!res.ok) throw new Error("Failed to fetch AQI");
  return res.json();
}

export async function fetchAQIHistory(limit = 5) {
  const res = await fetch(`${API_BASE_URL}/aqi/history?limit=${limit}`);
  if (!res.ok) throw new Error("Failed to fetch AQI history");
  return res.json();
}

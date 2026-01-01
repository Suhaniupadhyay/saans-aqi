const API_BASE_URL = "http://localhost:8080"; 
// later replace with Render URL

export async function fetchAQI() {
  const res = await fetch(`${API_BASE_URL}/aqi`);
  if (!res.ok) throw new Error("Failed to fetch AQI");
  return res.json();
}

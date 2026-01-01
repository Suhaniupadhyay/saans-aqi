import { API_BASE_URL } from "../config";

export async function fetchRouteAQI(params) {
  const query = new URLSearchParams(params).toString();

  const res = await fetch(
    `${API_BASE_URL}/route-aqi?${query}`
  );

  if (!res.ok) {
    throw new Error("Failed to fetch route AQI");
  }

  return res.json();
}
export async function fetchCleanestRoute({
  fromLat,
  fromLng,
  toLat,
  toLng
}) {
  const res = await fetch(
    `http://localhost:8080/route-cleanest?fromLat=${fromLat}&fromLng=${fromLng}&toLat=${toLat}&toLng=${toLng}`
  );

  if (!res.ok) {
    throw new Error("Failed to fetch cleanest route");
  }

  return res.json();
}

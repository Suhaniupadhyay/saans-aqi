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

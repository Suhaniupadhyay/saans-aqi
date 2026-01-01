import { API_BASE_URL } from "../config";
export async function fetchSaansScore(profile) {
  const params = new URLSearchParams({
    age: profile.age,
    asthma: profile.asthma,
    smoker: profile.smoker,
    hours: profile.exposureHours
  });

  const response = await fetch(
    `${API_BASE_URL}/saans-score?${params.toString()}`
  );

  if (!response.ok) {
    throw new Error("Failed to fetch SAANS score");
  }

  return response.json();
}

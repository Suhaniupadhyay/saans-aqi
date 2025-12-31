
// SAANS Health Logic (Personalized)
export function calculateSaansImpact(aqi, pollutants, profile) {
  const pm25 = pollutants.pm25?.v || 0;
  const pm10 = pollutants.pm10?.v || 0;
  const no2  = pollutants.no2?.v  || 0;
  const o3   = pollutants.o3?.v   || 0;

  // -----------------------
  // Base organ scores
  // -----------------------
  let lungs  = 100 - (pm25 * 0.3 + pm10 * 0.2);
  let heart  = 100 - (pm25 * 0.25 + no2 * 0.5);
  let brain  = 100 - (pm25 * 0.2 + o3 * 0.4);
  let mental = 100 - (aqi * 0.25);

  // -----------------------
  // Personal multipliers
  // -----------------------
  const age = profile.age || 30;
  const asthma = profile.asthma || false;
  const smoker = profile.smoker || false;

  // Age effect
  if (age < 12) {
    lungs *= 0.8;
  } else if (age > 45) {
    lungs *= 0.85;
    heart *= 0.85;
  }

  // Asthma effect
  if (asthma) {
    lungs *= 0.7;
  }

  // Smoking effect
  if (smoker) {
    lungs *= 0.75;
    heart *= 0.8;
  }
  // -----------------------
  // Exposure time multiplier
  // -----------------------
  const hours = profile.exposureHours || 0;
  const exposureFactor = Math.max(0.6, 1 - 0.05 * hours);

  lungs  *= exposureFactor;
  heart  *= exposureFactor;
  brain  *= exposureFactor;
  mental *= exposureFactor;

  // -----------------------
  // Clamp values (0–100)
  // -----------------------
  lungs  = Math.max(0, Math.round(lungs));
  heart  = Math.max(0, Math.round(heart));
  brain  = Math.max(0, Math.round(brain));
  mental = Math.max(0, Math.round(mental));

  const saansScore = Math.round(
    (lungs + heart + brain + mental) / 4
  );

  return { lungs, heart, brain, mental, saansScore };
}


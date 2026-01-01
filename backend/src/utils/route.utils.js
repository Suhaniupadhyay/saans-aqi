// Generate intermediate points between source & destination
export function generateRoutePoints(fromLat, fromLng, toLat, toLng, steps = 5) {
  const points = [];

  const latStep = (toLat - fromLat) / steps;
  const lngStep = (toLng - fromLng) / steps;

  for (let i = 0; i <= steps; i++) {
    points.push({
      lat: fromLat + latStep * i,
      lng: fromLng + lngStep * i
    });
  }

  return points;
}

// =======================
// Alerts Page (Route-based, FINAL)
// =======================

export default function Alerts({ routeAQI }) {

  // -----------------------
  // Guard: No route yet
  // -----------------------
  if (!routeAQI) {
    return (
      <div className="flex flex-1 items-center justify-center bg-slate-900 text-slate-400">
        ⚠️ We haven’t checked your route yet.
        Air quality can seriously affect health.
        Please calculate a route from the Home page to see if the air is safe for you.
      </div>
    );
  }
  // Extract backend data
  const { summary, healthImpact, samples } = routeAQI;

  const worstSample = samples.find(
    s => s.aqi === summary.worstAQI
  );
  // AQI color logic
  const statusColor =
    summary.worstAQI <= 50
      ? "bg-green-600"
      : summary.worstAQI <= 100
      ? "bg-yellow-500"
      : summary.worstAQI <= 200
      ? "bg-orange-500"
      : "bg-red-600";

  // =======================
  // UI
  // =======================
  return (
    <div className="flex flex-1 justify-center bg-slate-900 text-white">
      <div className="w-full max-w-5xl p-6 space-y-6 mt-6">

        {/* Title */}
        <h2 className="text-2xl font-bold">
          🚨 Route Air Quality Alert
        </h2>

        {/* Main AQI Card */}
        <div
          className={`p-6 rounded-2xl ${statusColor} bg-opacity-90 
          shadow-lg ring-1 ring-white/10`}
        >
          <p className="text-sm uppercase tracking-wide">
            Worst AQI on Route
          </p>

          <p className="text-5xl font-bold mt-2">
            {summary.worstAQI}
          </p>

          <p className="mt-2 text-lg font-semibold">
            SAANS Health Score: {summary.saansScore}
          </p>

          <p className="mt-3 text-sm">
            {summary.saansScore < 40
              ? "High health risk. Avoid travel if possible."
              : summary.saansScore < 70
              ? "Moderate risk. Limit prolonged exposure."
              : "Relatively safe air quality on this route."}
          </p>
        </div>

        {/* Health Impact */}
        <div className="p-5 rounded-lg bg-slate-800 border border-slate-700">
          <h3 className="text-lg font-semibold mb-3">
            🫁 Health Impact Breakdown
          </h3>

          <div className="grid grid-cols-2 gap-4 text-sm">
            <p>Lungs: <b>{healthImpact.lungs}</b></p>
            <p>Heart: <b>{healthImpact.heart}</b></p>
            <p>Brain: <b>{healthImpact.brain}</b></p>
            <p>Mental: <b>{healthImpact.mental}</b></p>
          </div>
        </div>

        {/* Pollutants at Worst Point */}
        {worstSample && (
          <div className="p-5 rounded-lg bg-slate-800 border border-slate-700">
            <h3 className="text-lg font-semibold mb-4">
              🌫️ Pollutants at Worst Route Point
            </h3>

            <div className="space-y-2 text-sm">
              {Object.entries(worstSample.pollutants).map(([name, obj]) => (
                <div
                  key={name}
                  className="flex justify-between items-center"
                >
                  <span className="uppercase tracking-wide">
                    {name}
                  </span>
                  <span className="font-semibold">
                    {obj.v}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Recommendations */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

          <div className="p-4 rounded-lg bg-slate-800 border border-slate-700 text-center">
            <p className="text-3xl">😷</p>
            <p className="mt-2 font-medium">Wear a Mask</p>
            <p className="text-sm text-slate-400 mt-1">
              Strongly recommended
            </p>
          </div>

          <div className="p-4 rounded-lg bg-slate-800 border border-slate-700 text-center">
            <p className="text-3xl">🏠</p>
            <p className="mt-2 font-medium">Limit Exposure</p>
            <p className="text-sm text-slate-400 mt-1">
              Reduce travel time
            </p>
          </div>

          <div className="p-4 rounded-lg bg-slate-800 border border-slate-700 text-center">
            <p className="text-3xl">🚴</p>
            <p className="mt-2 font-medium">Avoid Exercise</p>
            <p className="text-sm text-slate-400 mt-1">
              Especially outdoors
            </p>
          </div>

        </div>

      </div>
    </div>
  );
}

export default function Alerts({ aqi, aqiStatus, advice }) {

  // 🔹 Color based on AQI status
  const statusColor =
    aqiStatus === 'Good'
      ? 'bg-green-600'
      : aqiStatus === 'Moderate'
      ? 'bg-yellow-500'
      : aqiStatus === 'Poor'
      ? 'bg-orange-500'
      : 'bg-red-600'

  return (
    <div className="flex flex-1 justify-center bg-slate-900 text-white">

      {/* Main centered container */}
      <div className="w-full max-w-5xl p-6 space-y-6 mt-6">

        {/* Page Title */}
        <h2 className="text-2xl font-bold flex items-center gap-2">
          🚨 Air Quality Alerts
        </h2>

        {/* 🔴 AQI Alert Card */}
        {aqi !== null ? (
          <div
            className={`p-6 rounded-2xl ${statusColor} bg-opacity-90 
            shadow-lg ring-1 ring-white/10`}
          >
            <p className="text-sm uppercase tracking-wide">
              Current AQI
            </p>

            <p className="text-5xl font-bold mt-2">
              {aqi}
            </p>

            <p className="mt-2 text-lg font-semibold">
              {aqiStatus}
            </p>

            <p className="mt-3 text-sm">
              {advice}
            </p>

            <p className="mt-2 text-xs text-white/70">
              Last updated: just now
            </p>
          </div>
        ) : (
          <p className="text-slate-400">
            No AQI data yet. Please calculate AQI from Home page.
          </p>
        )}

        {/* ❓ Why this alert */}
        {aqi !== null && (
          <div className="p-4 rounded-lg bg-slate-800/70 border border-white/10">
            <h3 className="text-sm uppercase tracking-wide text-slate-400 mb-2">
              Why this alert?
            </h3>

            <ul className="text-sm text-slate-300 space-y-1 list-disc list-inside">
              <li>High particulate matter (PM2.5) detected on the selected route</li>
              <li>Weather conditions may be trapping pollutants near ground level</li>
              <li>Air quality exceeds recommended health limits</li>
            </ul>
          </div>
        )}

        {/* 🩺 Health Recommendations */}
        {aqi !== null && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

            {/* Mask */}
            <div className="p-4 rounded-lg bg-slate-800 border border-slate-700 
            text-center hover:scale-105 transition">
              <p className="text-3xl">😷</p>
              <p className="mt-2 font-medium">Wear a Mask</p>
              <p className="text-sm text-slate-400 mt-1">
                Recommended in polluted air
              </p>
            </div>

            {/* Stay Indoors */}
            <div className="p-4 rounded-lg bg-slate-800 border border-slate-700 
            text-center hover:scale-105 transition">
              <p className="text-3xl">🏠</p>
              <p className="mt-2 font-medium">Stay Indoors</p>
              <p className="text-sm text-slate-400 mt-1">
                Avoid unnecessary travel
              </p>
            </div>

            {/* Limit Exercise */}
            <div className="p-4 rounded-lg bg-slate-800 border border-slate-700 
            text-center hover:scale-105 transition">
              <p className="text-3xl">🚴</p>
              <p className="mt-2 font-medium">Limit Exercise</p>
              <p className="text-sm text-slate-400 mt-1">
                Avoid outdoor workouts
              </p>
            </div>

          </div>
        )}

        {/* 🌫️ Pollutants Breakdown */}
        {aqi !== null && (
          <div className="p-5 rounded-lg bg-slate-800 border border-slate-700">
            <h3 className="text-lg font-semibold mb-4">
              Pollutants Breakdown
            </h3>

            <div className="space-y-3 text-sm">

              <div className="flex justify-between">
                <span>PM2.5</span>
                <span className="text-red-400 font-medium">High</span>
              </div>

              <div className="flex justify-between">
                <span>PM10</span>
                <span className="text-yellow-400 font-medium">Moderate</span>
              </div>

              <div className="flex justify-between">
                <span>NO₂</span>
                <span className="text-green-400 font-medium">Normal</span>
              </div>

              <div className="flex justify-between">
                <span>SO₂</span>
                <span className="text-green-400 font-medium">Low</span>
              </div>

            </div>
          </div>
        )}

      </div>
    </div>
  )
}



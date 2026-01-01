import { useState, useEffect } from 'react'
import { MapContainer, TileLayer, Marker, Popup, Polyline } from 'react-leaflet'
import smokeBg from '../assets/smoke-bg.png'
import { fetchRouteAQI } from "../services/routeApi";
import { fetchAQIHistory } from "../services/aqiApi";
import { fetchCleanestRoute } from "../services/routeApi";

// 🌍 FREE & SAFE: Place name → coordinates
async function getCoordinates(place) {
  if (!place) return null

  const res = await fetch(
    `https://nominatim.openstreetmap.org/search?format=json&q=${place}`
  )
  const data = await res.json()

  if (data.length > 0) {
    return [parseFloat(data[0].lat), parseFloat(data[0].lon)]
  }
  return null
}

// ✅ Helper: AQI label + color
function getAQILabel(aqi) {
  if (aqi <= 50) return { text: "Good", color: "bg-green-500" }
  if (aqi <= 100) return { text: "Moderate", color: "bg-yellow-400" }
  if (aqi <= 200) return { text: "Poor", color: "bg-orange-500" }
  return { text: "Severe", color: "bg-red-500" }
}

// ✅ Helper: format time
function formatTime(dateStr) {
  const d = new Date(dateStr)
  return d.toLocaleString("en-IN", {
    hour: "numeric",
    minute: "2-digit",
    day: "numeric",
    month: "short"
  })
}

export default function Home({
  source,
  destination,
  setSource,
  setDestination,
  routeAQI,
  setRouteAQI
}) {
  console.log("Home received routeAQI:", routeAQI);

  const [loadingRoute, setLoadingRoute] = useState(false)
  const [routeColor, setRouteColor] = useState('#0041C2')
  const [cleanestData, setCleanestData] = useState(null)

  // ✅ AQI history state
  const [aqiHistory, setAqiHistory] = useState([])

  const route = [source, destination]

  // ✅ Load AQI history (last 5)
  useEffect(() => {
    async function loadAQIHistory() {
      try {
        const data = await fetchAQIHistory(5)
        setAqiHistory(data.data || [])
        console.log("AQI HISTORY (Home):", data.data)
      } catch (err) {
        console.error("AQI HISTORY ERROR:", err)
      }
    }

    loadAQIHistory()
  }, [])

  // route backend wala function 
  async function calculateRouteAQI() {
    setLoadingRoute(true);

    try {
      const data = await fetchRouteAQI({
        fromLat: source[0],
        fromLng: source[1],
        toLat: destination[0],
        toLng: destination[1],
        age: 25,
        asthma: false,
        smoker: false,
        hours: 1
      });

      setRouteAQI(data);

      const cleanest = await fetchCleanestRoute({
        fromLat: source[0],
        fromLng: source[1],
        toLat: destination[0],
        toLng: destination[1]
      });

      setCleanestData(cleanest);

    } catch (err) {
      console.error("Route AQI failed", err);
    } finally {
      setLoadingRoute(false);
    }
  }

  // 🌫️ Mock AQI calculation
  function calculateMockAQI() {
    const value = Math.floor(Math.random() * 250) + 20

    if (value <= 50) {
      setRouteColor('green')
    } else if (value <= 100) {
      setRouteColor('yellow')
    } else if (value <= 200) {
      setRouteColor('orange')
    } else {
      setRouteColor('red')
    }
  }

  return (
    <div className="relative flex flex-1 overflow-hidden">

      {/* 🌌 Slow rotating background image */}
      <div
        className="absolute -top-1/2 -left-1/2 w-[200%] h-[200%] rotating-bg"
        style={{
          backgroundImage: `url(${smokeBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />

      {/* 🌫️ Dark overlay for readability */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />

      {/* 🔲 Main content */}
      <div className="relative z-10 flex flex-1">

        {/* 🪟 Glass Sidebar */}
        <aside
          className="w-80 p-5 space-y-4
          bg-slate-800/40 backdrop-blur-xl
          border-r border-white/10 shadow-xl
          animate-[fadeIn_0.8s_ease-out]"
        >
          <h2 className="text-lg font-semibold">Route & AQI</h2>

          {/* Source */}
          <input
            type="text"
            placeholder="Source location (e.g. Delhi)"
            className="w-full p-3 rounded-lg
            bg-white/10 backdrop-blur
            text-white placeholder-slate-300
            outline-none border border-white/20
            focus:ring-2 focus:ring-blue-500"
            onBlur={async (e) => {
              const coords = await getCoordinates(e.target.value)
              if (coords) setSource(coords)
            }}
          />

          {/* Destination */}
          <input
            type="text"
            placeholder="Destination location (e.g. Noida)"
            className="w-full p-3 rounded-lg
            bg-white/10 backdrop-blur
            text-white placeholder-slate-300
            outline-none border border-white/20
            focus:ring-2 focus:ring-blue-500"
            onBlur={async (e) => {
              const coords = await getCoordinates(e.target.value)
              if (coords) setDestination(coords)
            }}
          />

          {/* Button */}
          <button
            onClick={calculateRouteAQI}
            disabled={loadingRoute || !source || !destination}
            className="w-full py-3 rounded-lg font-semibold
            bg-blue-500/80 hover:bg-blue-400/80
            backdrop-blur shadow-lg
            active:scale-95 transition-all duration-200"
          >
            {loadingRoute ? "Calculating Route AQI..." : "Find Cleanest Route"}
          </button>

          {/* 🪟 AQI Glass Card */}
          <div className="mt-4 p-4 rounded-xl bg-white/10 backdrop-blur-lg border border-white/20 shadow-lg">
            <p className="text-sm text-slate-300">Air Quality Index</p>

            <p className="text-4xl font-bold mt-1">
              {routeAQI ? routeAQI.summary.averageAQI : '--'}
            </p>

            <p className="mt-1 text-sm font-medium">
              {routeAQI ? `Worst AQI: ${routeAQI.summary.worstAQI}` : ''}
            </p>

            {routeAQI && (
              <p className="mt-2 text-sm text-slate-300">
                SAANS Health Score: {routeAQI.summary.saansScore}
              </p>
            )}
          </div>

          {/* ✅ AQI HISTORY SECTION */}
          <div className="mt-6 space-y-2">
            <h3 className="text-sm font-semibold text-slate-300">
              Recent AQI History
            </h3>

            {aqiHistory.length === 0 && (
              <p className="text-xs text-slate-400">No history available</p>
            )}

            {aqiHistory.map((item) => {
              const label = getAQILabel(item.aqi)

              return (
                <div
                  key={item._id}
                  className="flex items-center justify-between p-2 rounded-lg bg-white/5 border border-white/10 text-xs"
                >
                  <div>
                    <p className="text-slate-400">
                      {formatTime(item.recordedAt)}
                    </p>
                    <p className="font-semibold">AQI: {item.aqi}</p>
                  </div>

                  <span
                    className={`px-2 py-0.5 rounded-full text-black text-[10px] ${label.color}`}
                  >
                    {label.text}
                  </span>
                </div>
              )
            })}
          </div>

        </aside>

        {/* 🗺️ Map */}
        <main className="flex-[0.65] p-4">
          <div className="h-full rounded-2xl overflow-hidden shadow-2xl border border-white/10">
            <MapContainer center={source} zoom={12} style={{ height: '100%', width: '100%' }}>
              <TileLayer
                attribution="&copy; OpenStreetMap contributors"
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />

              <Marker position={source}><Popup>Source Location</Popup></Marker>
              <Marker position={destination}><Popup>Destination Location</Popup></Marker>

              {/* All routes (faded) */}
              {cleanestData?.allRoutes.map((r, idx) => (
                <Polyline
                  key={idx}
                  positions={r.points.map(p => [p.lat, p.lng])}
                  pathOptions={{
                    color: "#94a3b8",
                    weight: 3,
                    opacity: 0.4
                  }}
                />
              ))}

              {/* Cleanest route (highlighted) */}
              {cleanestData && (
                <Polyline
                  positions={cleanestData.cleanestRoute.points.map(p => [p.lat, p.lng])}
                  pathOptions={{
                    color: "#22c55e",
                    weight: 6
                  }}
                />
              )}

            </MapContainer>
          </div>
        </main>

      </div>
    </div>
  )
}

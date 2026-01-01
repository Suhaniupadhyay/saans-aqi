import { useState } from 'react'
import { MapContainer, TileLayer, Marker, Popup, Polyline } from 'react-leaflet'
import smokeBg from '../assets/smoke-bg.png'
import { fetchRouteAQI } from "../services/routeApi";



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

export default function Home({
  source,
  destination,
  setSource,
  setDestination,
  routeAQI,
  setRouteAQI
}) {
console.log("Home received routeAQI:", routeAQI);
  const [loadingRoute, setLoadingRoute] = useState(false);
  const [routeColor, setRouteColor] = useState('#0041C2')

  const route = [source, destination]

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
          <div
            className="mt-4 p-4 rounded-xl
            bg-white/10 backdrop-blur-lg
            border border-white/20 shadow-lg
            transition hover:scale-[1.02]"
          >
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
        </aside>

        {/* 🗺️ Smaller framed Map */}
        <main className="flex-[0.65] p-4">
          <div className="h-full rounded-2xl overflow-hidden shadow-2xl border border-white/10">
            <MapContainer
              center={source}
              zoom={12}
              style={{ height: '100%', width: '100%' }}
            >
              <TileLayer
                attribution="&copy; OpenStreetMap contributors"
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />

              <Marker position={source}>
                <Popup>Source Location</Popup>
              </Marker>

              <Marker position={destination}>
                <Popup>Destination Location</Popup>
              </Marker>

              <Polyline
                positions={route}
                pathOptions={{ color: routeColor, weight: 4 }}
              />
            </MapContainer>
          </div>
        </main>

      </div>
    </div>
  )
}

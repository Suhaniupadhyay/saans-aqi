// Imports
import { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import L from 'leaflet'
import logo from './assets/logo.png'
import { fetchAQI, fetchAQIHistory } from "./services/aqiApi"
import Home from './pages/Home'
import Alerts from './pages/Alerts'
import About from './pages/About'
import Login from './pages/Login'

// Leaflet Marker Fix
delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl:
    'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl:
    'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
})

// App Component
export default function App() {

  // 🌍 Global State
  const [loading, setLoading] = useState(true)
  const [source, setSource] = useState([28.6139, 77.2090])       // Delhi
  const [destination, setDestination] = useState([28.5355, 77.3910]) // Noida

  const [aqi, setAqi] = useState(null)
  const [aqiStatus, setAqiStatus] = useState("")
  const [advice, setAdvice] = useState("")

  const [routeAQI, setRouteAQI] = useState(null)

  // Splash Screen Timer
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2000)
    return () => clearTimeout(timer)
  }, [])

  // 🌫️ Fetch AQI from Backend
  useEffect(() => {
    async function loadAQI() {
      try {
        const data = await fetchAQI()

        setAqi(data.aqi)

        // AQI → Status & Advice mapping
        if (data.aqi <= 50) {
          setAqiStatus("Good")
          setAdvice("Air quality is safe.")
        } else if (data.aqi <= 100) {
          setAqiStatus("Moderate")
          setAdvice("Sensitive people should reduce outdoor activity.")
        } else if (data.aqi <= 200) {
          setAqiStatus("Poor")
          setAdvice("Limit prolonged outdoor exposure.")
        } else {
          setAqiStatus("Severe")
          setAdvice("Avoid outdoor activity. High health risk.")
        }

      } catch (err) {
        console.error(err)
      }
    }

    loadAQI()
  }, [])

  // 🕒 Fetch AQI History (Backend Verification Only)
  useEffect(() => {
    async function loadAQIHistory() {
      try {
        const history = await fetchAQIHistory()
        console.log("AQI HISTORY FROM BACKEND:", history)
      } catch (err) {
        console.error("AQI HISTORY ERROR:", err)
      }
    }

    loadAQIHistory()
  }, [])

  // Splash Screen UI
  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center bg-slate-900">
        <div className="w-48 h-48 rounded-full bg-slate-900 flex items-center justify-center splash-zoom">
          <img
            src={logo}
            alt="SAANS.AQI Logo"
            className="w-28 h-28 object-contain"
          />
        </div>
      </div>
    )
  }

  // Main Application UI
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col bg-slate-900 text-white">

        {/* 🔝 Header */}
        <header className="h-14 flex items-center justify-between px-6 border-b border-slate-700">
          <div className="flex items-center gap-2">
            <img src={logo} className="w-8 h-8" />
            <h1 className="text-xl font-bold">SAANS.AQI</h1>
          </div>

          <nav className="flex gap-4 text-sm">
            <Link to="/" className="hover:text-blue-400">Home</Link>
            <Link to="/alerts" className="hover:text-blue-400">Alerts</Link>
            <Link to="/about" className="hover:text-blue-400">About</Link>
            <Link to="/login" className="hover:text-blue-400">Login</Link>
          </nav>
        </header>

        {/* 📄 Pages */}
        <Routes>

          {/* 🏠 Home Page */}
          <Route
            path="/"
            element={
              <Home
                source={source}
                destination={destination}
                setSource={setSource}
                setDestination={setDestination}
                routeAQI={routeAQI}
                setRouteAQI={setRouteAQI}
              />
            }
          />

          {/* 🚨 Alerts Page */}
          <Route
            path="/alerts"
            element={<Alerts routeAQI={routeAQI} />}
          />

          {/* ℹ️ About Page */}
          <Route path="/about" element={<About />} />

          {/* 🔐 Login Page */}
          <Route path="/login" element={<Login />} />

        </Routes>

      </div>
    </BrowserRouter>
  )
}

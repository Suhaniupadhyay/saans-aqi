import { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import L from 'leaflet'
import logo from './assets/logo.png'

import Home from './pages/Home'
import Alerts from './pages/Alerts'
import About from './pages/About'
import Login from './pages/Login'

// Leaflet marker fix
delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl:
    'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl:
    'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
})

export default function App() {
  // 🔹 Global states
  const [loading, setLoading] = useState(true)
  const [source, setSource] = useState([28.6139, 77.2090]) // Delhi
  const [destination, setDestination] = useState([28.5355, 77.3910]) // Noida
  const [aqi, setAqi] = useState(null)
  const [aqiStatus, setAqiStatus] = useState('')
  const [advice, setAdvice] = useState('')


  // 🔹 Splash screen timer
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2000)
    return () => clearTimeout(timer)
  }, [])

  // 🔹 Splash Screen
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

  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col bg-slate-900 text-white">

        {/* Header */}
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

        {/* Pages */}
        <Routes>
          <Route      //home page route
            path="/"
            element={
              <Home
  source={source}
  destination={destination}
  setSource={setSource}
  setDestination={setDestination}
  aqi={aqi}
  setAqi={setAqi}
  aqiStatus={aqiStatus}
  setAqiStatus={setAqiStatus}
  advice={advice}
  setAdvice={setAdvice}
/>

            }
          />
          <Route    //alerts page route
  path="/alerts"
  element={
    <Alerts
      aqi={aqi}
      aqiStatus={aqiStatus}
      advice={advice}
    />
  }
/>

          <Route path="/about" element={<About />} />
          <Route path="/login" element={<Login />} />
        </Routes>

      </div>
    </BrowserRouter>
  )
}





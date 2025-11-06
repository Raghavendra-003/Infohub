import React, { useState } from 'react'

export default function Weather() {
  const [city, setCity] = useState('Hyderabad')
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const fetchWeather = async () => {
    setLoading(true); setError(''); setData(null)
    try {
      const resp = await fetch(`${import.meta.env.VITE_API_BASE || 'http://localhost:4000'}/api/weather?city=${encodeURIComponent(city)}`)
      const j = await resp.json()
      if (j.success) setData(j.data)
      else setError(j.error || 'Failed')
    } catch (err) {
      setError('Network error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <div className="row">
        <input value={city} onChange={e=>setCity(e.target.value)} />
        <button onClick={fetchWeather}>Get</button>
      </div>
      {loading && <p>Loading...</p>}
      {error && <p className="error">{error}</p>}
      {data && (
        <div className="card">
          <h3>{data.city}</h3>
          <p>{data.temp} °C — {data.description}</p>
          <p>Humidity: {data.humidity}% | Wind: {data.windSpeed} m/s</p>
        </div>
      )}
    </div>
  )
}

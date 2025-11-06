import React, { useState } from 'react'

export default function Quotes() {
  const [quote, setQuote] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const fetchQuote = async () => {
    setLoading(true); setError(''); setQuote(null)
    try {
      const resp = await fetch(`${import.meta.env.VITE_API_BASE || 'http://localhost:4000'}/api/quote`)
      const j = await resp.json()
      if (j.success) setQuote(j.data.quote)
      else setError(j.error || 'Failed to fetch quote')
    } catch (err) {
      setError('Network error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <div className="row">
        <button onClick={fetchQuote}>Get Motivational Quote</button>
      </div>
      {loading && <p>Loading...</p>}
      {error && <p className="error">{error}</p>}
      {quote && <div className="card"><p>{quote}</p></div>}
    </div>
  )
}

import React, { useState } from 'react'

export default function Converter() {
  const [amount, setAmount] = useState(100)
  const [to, setTo] = useState('USD')
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const doConvert = async () => {
    setLoading(true); setError(''); setResult(null)
    try {
      const resp = await fetch(`${import.meta.env.VITE_API_BASE || 'http://localhost:4000'}/api/convert?amount=${amount}&to=${to}`)
      const j = await resp.json()
      if (j.success) setResult(j.data)
      else setError(j.error || 'Conversion failed')
    } catch (err) {
      setError('Network error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <div className="row">
        <input type="number" value={amount} onChange={e=>setAmount(e.target.value)} />
        <select value={to} onChange={e=>setTo(e.target.value)}>
          <option>USD</option>
          <option>EUR</option>
        </select>
        <button onClick={doConvert}>Convert</button>
      </div>
      {loading && <p>Loading...</p>}
      {error && <p className="error">{error}</p>}
      {result && (
        <div className="card">
          <p>{result.original} INR → {result.converted} {result.to}</p>
          {result.note && <small>{result.note}</small>}
        </div>
      )}
    </div>
  )
}

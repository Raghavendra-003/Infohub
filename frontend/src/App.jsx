import React, { useState } from 'react'
import NavTabs from './components/NavTabs'
import Weather from './components/Weather'
import Converter from './components/Converter'
import Quotes from './components/Quotes'

export default function App() {
  const [active, setActive] = useState('weather')
  return (
    <div className="container">
      <h1>InfoHub</h1>
      <NavTabs active={active} setActive={setActive} />
      <div className="module">
        {active === 'weather' && <Weather />}
        {active === 'convert' && <Converter />}
        {active === 'quotes' && <Quotes />}
      </div>
    </div>
  )
}

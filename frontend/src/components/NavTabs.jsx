import React from 'react'

export default function NavTabs({ active, setActive }) {
  return (
    <div className="tabs">
      <button className={active==='weather'?'active':''} onClick={()=>setActive('weather')}>Weather</button>
      <button className={active==='convert'?'active':''} onClick={()=>setActive('convert')}>Converter</button>
      <button className={active==='quotes'?'active':''} onClick={()=>setActive('quotes')}>Quotes</button>
    </div>
  )
}

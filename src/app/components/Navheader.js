import React from 'react'

function Navheader() {
  return (
    <header className='text-center'>
        <h1 className='text-4xl font-extrabold bg-gradient-to-l from-yellow-300 via-red-600 to-green-500 text-transparent bg-clip-text inline-block' style={{ filter:'drop-shadow(0 0 10px rgba(100, 100, 100, 0.7))' }}>CUYFAC | PREDICT YOUR FACE</h1>
        <p className='text-amber-200'>Ramal berdasarkan foto selfie kalian</p>
    </header>
  )
}

export default Navheader
import { useState, useEffect } from 'react'


function App() {
const [time, setTime] = useState(new Date());

useEffect(() => {
     setInterval(() => {
      setTime(new Date)
     }, 1000)
}, [])

const hours = time.getHours();
const isNight = hours >= 19 || hours < 6;


  return (
    <>
      <div className='clock-container'>
        <h1 className='time'>{time.toLocaleTimeString()}</h1>
        <p className='greet'>{isNight ? "Good Night 🌙" : "Good Day 🌞"}</p>
        <p className='date'>{time.toLocaleDateString()}</p>
      </div>
    </>
  )
}

export default App

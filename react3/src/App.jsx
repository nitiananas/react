import React from 'react'
import Navbar from './navabr'
import Hero from './Components/hero'
import Footer from './Components/footer'
import { useState } from 'react'

const App = () => {
  let [count , setCount]=useState(0);
  return (
    <div>
      <h1>Count is - {count}</h1>
      <button onClick={()=>{
        setCount(count++);
        }}>Increment</button>
    </div>
  )
}

export default App

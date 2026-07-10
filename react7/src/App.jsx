import React, { useRef } from 'react'
import Form from './components/form'
import Rhf from './components/Rhf'

const App = () => {
  console.log("App is rerendering")
  const inpRef=useRef()
  return (
    <div className='  h-screen bg-gray-200'>
      <h1 className='mb-8 pt-8 pl-8'>Heyy this is the React Hook Form</h1>
      <input ref={inpRef} type="text" placeholder='type...' />
      <button onClick={()=>console.log(inpRef.current.value)}> submit</button>
      <Rhf/>
    </div>
  )
}

export default App

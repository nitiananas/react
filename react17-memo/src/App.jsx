import React, { useCallback, useState } from 'react'
import Home from './pages/Home';
import About from './pages/About';

const App = () => {
  let [count , setCount]=useState(0);
  let [users, setUsers]=useState({
    name:"Anas",
    id:786

  })
  let greet=useCallback(()=>{
    console.log("Good evening")
  },[])
  console.log("App rendering ....")
  return (
    <div>
      <h1 >Count is-{count}</h1>
      <h2>Name is - {users.name}</h2>
      <button onClick={()=>{
        setCount(count+1)
      }}>Increment</button>
      <button onClick={()=>{
        setUsers({...users,name:"Ranjeet"})
      }}>Change Name</button>
      <Home greet={greet}/>
      <About greet={greet}/>
    </div>
  )
}

export default App

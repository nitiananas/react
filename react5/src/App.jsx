import {React,useState} from 'react'

const App = () => {
  console.log("App is rendering ");
  const [count , setCount]=useState(0);
  const [user,setUser]=useState("aman");
  
  const handleClick=()=>{
    setCount(count+1)
    setUser("Naman")
  }
  return (
    <div>
      <h1>Hello</h1>
      <h1>Count is -{count}</h1>
      <h1>User is-{user}</h1>
      <button onClick={handleClick}>Change Name</button> 
    </div>
  )
}

export default App

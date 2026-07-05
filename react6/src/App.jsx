import React from 'react'
import Login from './components/Login'
import Register from './components/Register'
import { useState } from 'react'
import UserCard from './components/UserCard'

const App = () => {
  const [toggle, setToggle]=useState(false)
  const [users,setUsers]=useState([])
  return (
    <div  className='bg-gray-300 h-screen  '>
       
        <Register setUsers={setUsers} setToggle={setToggle}/>
        {(
        users.map((elem)=> <UserCard user={elem}/>)
       ) }
    </div>
  )
}

export default App

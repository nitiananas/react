import React from 'react'
import { Outlet, useNavigate } from 'react-router'

const Home = () => {
    let navigate=useNavigate();
  return (
    <div className='flex flex-col items-center gap-10'>
        Heyy this is Home
        <button onClick={()=>navigate('/home/details')}>Nested Ko dikhao</button>
        <Outlet/>
    </div>
  )
}

export default Home

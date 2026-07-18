import React from 'react'
import { NavLink } from 'react-router'
const Navbar = () => {
  return (
    <div>
      <div className='flex mb-4 bg-gray-200 p-2 rounded-xl px-3 font-semibold items-center justify-between'>
      <NavLink to={"/"}>Logo</NavLink>
      <div className='flex items-center gap-10 justify-between'>
        <NavLink to={"/home"}>Home</NavLink>
        <NavLink to={"/about"}>About</NavLink>
        <NavLink to={"contact"}>Contact</NavLink>
      </div>
      <button>Login</button>
      
    </div>
    </div>
  )
}

export default Navbar

import React, { useContext } from 'react'
import { MyShop } from '../context/MyWebsite'

const Navbar = () => {
  let {setIsCartOpen}=  useContext(MyShop)
  return (
    <div className='flex bg-black p-5 text-yellow-200 h-10 items-center justify-between'>
      <div>Logo</div>
      <div className='flex text-xl gap-10 items-center'>
        <p className='cursor-pointer' onClick={()=>setIsCartOpen(false)}>Home</p>
        <p className='cursor-pointer' onClick={()=>setIsCartOpen(true)}>Cart</p>
      </div>
      <button className='rounded bg-gray-400 px-2 py-0.5'>Login</button>
    </div>
  )
}

export default Navbar

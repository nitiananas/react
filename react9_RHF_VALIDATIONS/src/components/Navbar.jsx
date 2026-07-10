import React from 'react'

const Navbar = ({setToggle}) => {
  return (
    <div className='flex justify-between items-center px-4 py-2 mt-2 mx-4 rounded-xl top-4 sticky bg-blue-200'>
      <div  className='w-10 h-10 rounded-full '>
        <img  src="https://icons.veryicon.com/png/o/miscellaneous/two-color-icon-library/user-286.png" alt="" />
      </div>
      <div className='flex gap-6 font-semibold  text-blue-600'>
        <h1 className='text-blue-600  hover:text-blue-800 hover:underline cursor-pointer'>Home</h1>
        <h1 className='text-blue-600 hover:text-blue-800 hover:underline cursor-pointer'>About</h1>
        <h1 className='text-blue-600 hover:text-blue-800 hover:underline cursor-pointer' >Contact</h1>
      </div>
      <div className=''>
        <button onClick={()=>setToggle((prev)=>!prev)} className='bg-gradient-to-br from-blue-900 to-indigo-900 cursor-pointer text-white font-semibold px-3 py-2 rounded-lg hover:scale-105'>Create User</button>
      </div>
    </div>
  )
}

export default Navbar

import React from 'react'

const Login = ({setToggle}) => {
  return (
    
      <div className='bg-white p-8 rounded-2xl gap-4   w-90 flex flex-col'>
        <h1>LogIn</h1>
        <form className='flex flex-col gap-4 ' action="">
        <input  className='p-2 border border-gray-400 rounded-xl' type="text" placeholder='email'/>
        <input className='p-2 border border-gray-400 rounded-xl' type="text" placeholder='paassword'/>
        <button className='bg-blue-600 text-xl text-white p-1 rounded-2xl'>Login</button>
        <p>Didn't have an Account? <span onClick={()=>setToggle((prev)=>!prev)} className='text-blue-600 cursor-pointer'>Register here</span></p>
      </form>
      </div>
    
  )
}

export default Login

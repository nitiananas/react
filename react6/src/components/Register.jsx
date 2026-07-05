import React from 'react'
import { useState } from 'react';

const Register = ({setToggle,setUsers}) => {
    const [formData,setFormData]=useState({
        name:"Anas",
        image:"https://dynamic-media-cdn.tripadvisor.com/media/photo-o/28/66/93/04/caption.jpg?w=800&h=800&s=1",
        email:"A@email.com",
        password:"sfoasdf9sf9"
    })
    
    
    const handleChange=(e)=>{
        let {name,value}=e.target;
        setFormData({...formData,[name]:value})
    }
    const handleSubmit=(e)=>{
        e.preventDefault();
        setUsers(prev=>[...prev,formData])
        setFormData({
            name:"",
            image:"",
            email:"",
            password:"",
        })
    }
  return (
        
      <div className='bg-white p-8 rounded-2xl gap-4   w-90 flex flex-col'>
        <h1 >Register</h1>
        <form onSubmit={handleSubmit} className='flex flex-col gap-4 ' action="">
        <input required
        value={formData.name}
        onChange={handleChange}  className='p-2 border border-gray-400 rounded-xl' type="text"  name="name" placeholder='name'/>
        <input required
        value={formData.image}
        onChange={handleChange}  className='p-2 border border-gray-400 rounded-xl' type="url"  name="image" placeholder='image url'/>
        <input required
        value={formData.email}
        onChange={handleChange}  className='p-2 border border-gray-400 rounded-xl' type="text" name="email" placeholder='email'/>
        <input required
        value={formData.password}
        onChange={handleChange} className='p-2 border border-gray-400 rounded-xl' type="password" name="password" placeholder='paassword'/>
        <button className='bg-blue-600 text-xl text-white p-1 rounded-2xl' >Register</button>
        <p>Already have an Account? <span onClick={()=>setToggle((prev)=>!prev)} className='text-blue-600 cursor-pointer'>Login here</span></p>
      </form>
      </div>
    
  )
}

export default Register

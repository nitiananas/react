import React from 'react'
import { useState } from 'react'

const Form = () => {
    const [formData,setFormData]=useState({});
    const handleChange=(e)=>{
        let {name,value}=e.target;
        setFormData({...formData, [name]:value})
    }
  return (
    <div className='flex flex-col p-20 w-100'>
      <input
      name='name'
      onChange={handleChange}
      type="text" 
       className='border-2 '
      />
      <input
      name='email'
      onChange={handleChange}
      type="text" 
       className='border-2 '
      />
      <input
      name='password'
      onChange={handleChange}
      type="text" 
       className='border-2 '
      />
      <h1>my name is -{formData.name}</h1>
      <h1>my email is -{formData.email}</h1>
      <h1>my password is -{formData.password}</h1>
    </div>
  )
}

export default Form

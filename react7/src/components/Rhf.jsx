import React from 'react'
import {useForm} from 'react-hook-form'
const Rhf = () => {
    console.log("RHF : RENDERING")
    let {
        
        register,
        handleSubmit,
        reset,
        formState:{errors}

    } =useForm();
    
  return (
    <div className='w-100 h-90 p-8 '>
      <form onSubmit={handleSubmit((data)=>{
        console.log(data)
        reset();
      })}  className='bg-white p-6 gap-3 flex-col flex rounded'>
        
       
        <input 
          {...register("productName")}
          type="text" 
          className='p-2 border border-gray-300 rounded' 
          placeholder='Product name'
        />
        
        <input 
          {...register("price")}
          type="text" 
          className='p-2 border border-gray-300 rounded' 
          placeholder='Price' 
        />
        
        <span>Select Category</span>
        <select {...register("category")} name="category" id="category">
          <option value="MENS">MENS</option>
          <option value="WOMEN">WOMEN</option>
          <option value="KIDS">KIDS</option>
        </select>
        
        <input 
          {...register("image")}
          type="text" 
          className='p-2 border border-gray-300 rounded' 
          placeholder='image'
        />
        
        
        <button type="submit" className='bg-blue-500 text-white p-2 rounded'>Create</button>
      </form>
    </div>
  )
}

export default Rhf

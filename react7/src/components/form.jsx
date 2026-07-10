import React, { useRef, useState } from 'react';

const Form = () => {
  console.log("Form is rendering");
  
  const [products,setProducts]=useState({});
  const formRef = useRef({}); 

  const handleSubmit = (e) => {
    e.preventDefault();
    
    let obj={
        pName:formRef.current.productName?.value,
        price:formRef.current.price?.value,
        category:formRef.current.cat?.value,
        image:formRef.current.img?.value
    }
    setProducts(obj);
  };

  return (
    <div className='w-80 h-full p-8'>
      <form onSubmit={handleSubmit} className='bg-white p-6 gap-3 flex-col flex rounded'>
        
       
        <input 
          ref={(el) => {  formRef.current.productName = el; }} 
          type="text" 
          className='p-2 border border-gray-300 rounded' 
          placeholder='Product name'
        />
        
        <input 
          ref={(el) => {  formRef.current.price = el; }} 
          type="text" 
          className='p-2 border border-gray-300 rounded' 
          placeholder='Price' 
        />
        
        <span>Select Category</span>
        <select ref={(el) => {  formRef.current.cat = el; }} name="category" id="category">
          <option value="MENS">MENS</option>
          <option value="WOMEN">WOMEN</option>
          <option value="KIDS">KIDS</option>
        </select>
        
        <input 
          ref={(el) => {formRef.current.img = el; }} 
          type="text" 
          className='p-2 border border-gray-300 rounded' 
          placeholder='image'
        />
        
        
        <button type="submit" className='bg-blue-500 text-white p-2 rounded'>Create</button>
      </form>
      
    </div>
  );
};

export default Form;

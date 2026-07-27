import React, { useEffect, useState } from 'react'

import ProductsCard from '../components/ProductsCard';
import { axiosInstance } from '../config/axiosInstance';
const ProductPage = () => {
  const [productsData,setProductsData]=useState([]);
  const [isLoading,setIsLoading]=useState(true);

  let getProductData=async()=>{
    try {
      const res=await axiosInstance.get('/products')
      console.log(res.data);
      setProductsData(res.data);
      setIsLoading(false);
    } catch (error) {
      console.log("error in the calling api for products")
    }
  } 

  useEffect(()=>{
    getProductData();
  },[])
  if(isLoading)return  <h1 className='flex mt-[50vh] justify-center text-4xl'>Loading Products...</h1>
  return (
    <div className='grid grid-cols-4 gap-2'>
      {
        productsData.map((value)=>{
          return <ProductsCard key={value.id} product={value}/>
        })
      }
    </div>
  )
}

export default ProductPage

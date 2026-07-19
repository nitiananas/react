import React, { useContext, useEffect } from 'react'
import axios from 'axios'
import { MyStore } from '../Context/MyContext'
import ProductsCard from '../Components/ProductsCard';
const Home = () => {
    let {productsData,setProductsData}=useContext(MyStore);
    console.log(productsData);
    let getProductsData=async()=>{
        try {
            let res=await axios.get("https://fakestoreapi.com/products");
            setProductsData(res.data);
        } catch (error) {
            console.log(error);
        }
    }
    
    useEffect(()=>{
        getProductsData();
    },[])
  return (
    <div className='grid md:grid-cols-4 gap-4 mt-8 mx-4'>
      {
        productsData.map((val)=>{
            return <ProductsCard key={val.id} product={val} />

        })
      }
    </div>
  )
}

export default Home

import React, { useContext, useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import axios from 'axios'
import ProductsCard from './components/ProductsCard'
import CartScreen from './pages/CartScreen'
import { MyStore } from './Context/MyContext'
const App = () => {
  const [productsData,setProductsData]=useState([]);

  const {isCartOpen,cartItems}=useContext(MyStore);
  console.log(productsData);
  const getProducts=async ()=>{
    try {
      let res=await axios("https://fakestoreapi.com/products");
      setProductsData(res.data);
    } catch (error) {
      console.error(error);
    }
  }
  useEffect(()=>{
    getProducts();
  },[])
  return (
    <div className='flex flex-col gap-4'>
      <Navbar />
      {isCartOpen
      ?(<div className="grid gap-6 p-6 md:grid-cols-2 xl:grid-cols-3">
        {productsData.map((elem) => {

          let isInCart=cartItems.find((val)=>val.id===elem.id)
          return <ProductsCard key={elem.id} product={elem} isInCart={isInCart}  />
        })}
      </div>):(<CartScreen />)}
    </div>
  )
}

export default App

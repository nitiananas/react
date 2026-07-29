import React, { useEffect, useState } from 'react'
import axios from 'axios';
const App = () => {
  const [searchData,setSearchData]=useState(null);
  let [productsData,setProductsData]=useState([]);
  const [scrollY,setScrollY]=useState(null);

  let throttle = false;



  const getProductsData=async()=>{  
    const res=await axios.get("https://fakestoreapi.com/products");
    setProductsData(res.data);
  }

  let filteredData=()=>{
    console.log("Filter running")
    let result = productsData.filter((val)=>{
      return val.title.toLowerCase().includes(searchData.toLowerCase());
    })
    setProductsData(result);
  }
  useEffect(()=>{
    if(!searchData)return ;
    let timeout=setTimeout(()=>{
      filteredData();
    },700)

    return ()=> clearTimeout(timeout);
  },[searchData])


  useEffect(()=>{

    

    const handleScroll=()=>{
      if(throttle)return;
      throttle=true;
      console.log("scroll trigerring...");
      setScrollY(window.scrollY);


      setTimeout(()=>{
        throttle=false
      },5000)
    }
    window.addEventListener("scroll",handleScroll);
    return ()=>window.removeEventListener("scroll",handleScroll)
  },[])
  useEffect(()=>{
    getProductsData();
  },[])
  return (
    <div>
     <h1>Debouncing...</h1>

     <input className='p-3 m-2 border border-gray' type='text' placeholder='Search Products'
      onChange={(e)=>{
        setSearchData(e.target.value)
      }}
     />
     

     {
      productsData.map((val)=>{
        return <h1 key={val.id}>{val.title}</h1>
      })
     }
    </div>
  )
}

export default App

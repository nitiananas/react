import React, { useEffect, useState } from 'react'

import UserCard from '../components/UserCard';
import { axiosInstance } from '../config/axiosInstance';
const Userspage = () => {
const [usersData,setUsersData]=useState([])
const [isLoading,setIsLoading]=useState(true);
  let getUsersData=async()=>{
    
    try {
      let res=await axiosInstance.get('/users');
      console.log(res.data);
      setUsersData(res.data);
      setIsLoading(false);
      
    } catch (error) {
      console.log("error in users api",error);
    }
  }
  useEffect(()=>{
    getUsersData();
  },[])

  if(isLoading)return <h1 className='flex mt-[50vh] justify-center text-4xl'>Loading users...</h1>
  return (
    <div className='grid grid-cols-4 gap-3 mt-4'>
      {
        usersData.map((value)=>{
          return <UserCard key={value.id} user={value}/>
        })
    }
    </div>
  )
}

export default Userspage

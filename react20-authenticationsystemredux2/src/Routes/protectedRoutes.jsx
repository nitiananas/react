import React from 'react'
import { useSelector } from 'react-redux'
import { Navigate, Outlet } from 'react-router'

const ProtectedRoutes = () => {
    let {user}=useSelector((store)=>{
        return store.auth
    })

    if(!user){
        return <Navigate to={"/"}/>
    }
  return <Outlet/>
}

export default ProtectedRoutes

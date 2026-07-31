import React from 'react'
import { useSelector } from 'react-redux'
import { Navigate, Outlet } from 'react-router'

const PublicProtectedRoutes = () => {
    let {user}=useSelector((store)=>{
        return store.auth
    })

    if(user){
        return <Navigate to={"/main"}/>
    }
  return <Outlet/>
}

export default PublicProtectedRoutes

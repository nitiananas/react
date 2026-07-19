import React from 'react'
import { Navigate } from 'react-router';

const ProtectedRoutes = ({children}) => {

  let isAdmin=false;
  if(!isAdmin){
    console.log("hey i'm running");
    alert("You're not an Admin madarchod!!!!!")
    return <Navigate to={"/home"}/>
  }
  return children;
}

export default ProtectedRoutes

import React, { useEffect } from 'react'
import {createBrowserRouter,RouterProvider} from 'react-router'
import AuthLayout from '../layout/AuthLayout'
import Login from '../pages/Login'
import Register from '../pages/Register'
import MainLayout from '../layout/MainLayout'
import Home from '../pages/Home'
import { toast } from 'react-toastify'
import { useDispatch } from 'react-redux'
import { addUser } from '../features/authSlice'
import PublicProtectedRoutes from './PublicProtectedRoutes'
import ProtectedRoutes from './protectedRoutes'
const AppRoutes = () => {
    const dispatch=useDispatch();
    const hydrateUser=()=>{
        let loggedInUser=JSON.parse(localStorage.getItem("LoggedInUser"));

        if(!loggedInUser){
            toast.error("Unauthorized user");
            return;
        }

        dispatch(addUser(loggedInUser))
    }

    useEffect(()=>{
        hydrateUser();
    },[])
    let router=createBrowserRouter([
        {
            path:'/',
            element:<PublicProtectedRoutes/>,
            children:[{
                path:"",
                element:<AuthLayout/>,
            children:[
                {
                    path:'',
                    element:<Login/>
                },
                {
                    path:'register',
                    element:<Register/>
                }
            ]

            }]
        },
        {
            path:'/main',
            element:<ProtectedRoutes/>,
            children:[
                {
                    path:"",
                    element:<MainLayout/>,
            children:[
                {
                    path:'',
                    element:<Home/>
                }
            ]
                }
            ]
        }
    ])
  return <RouterProvider router={router}/>
}

export default AppRoutes

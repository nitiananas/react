import React from 'react'
import { Route, Routes } from 'react-router'
import Home from '../pages/Home'
import About from '../pages/About'
import Products from '../pages/Products'
import ProductDetail from '../pages/ProductDetail'
import ProtectedRoutes from './ProtectedRoutes'

const Routing = () => {
  return (
    <div>
      <Routes>
        <Route path='/home' element={<Home/>}/>
        <Route path='/about' element={
            <ProtectedRoutes>
                <About/>
            </ProtectedRoutes>
        }/>
        <Route path='/products' element={<Products/>}/>
        <Route path='/details/:id' element={<ProductDetail/>}/>
      </Routes>
    </div>
  )
}

export default Routing

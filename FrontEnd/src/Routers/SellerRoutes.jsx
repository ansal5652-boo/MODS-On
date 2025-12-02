import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from '../Seller/Pages/Home'
import AddProduct from '../Seller/Pages/AddProduct'
import Orders from '../Seller/Pages/Orders'
import Complaints from '../Seller/Pages/Complaints'
import Reviews from '../Seller/Pages/Reviews'

const SellerRoutes = () => {
  return (
    <div>
        <Routes>
            <Route path='Home' element={<Home/>}/>
            <Route path='AddProduct' element={<AddProduct/>}/>
            <Route path='Orders' element={<Orders/>}/>
            <Route path='Complaints' element={<Complaints/>}/>
            <Route path='Reviews' element={<Reviews/>}/>



        </Routes>
    </div>
  )
}

export default SellerRoutes
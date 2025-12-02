import React from 'react'
import Order from '../Profile/Order'
import Whishlist from '../Profile/Whishlist'
import Profile from '../Profile/Profile'
import { Route, Routes } from 'react-router-dom'
import Complaint from '../Profile/Complaint'

const MenuRoutes = () => {
  return (
    <div>
         <Routes >
            <Route path='/*' element={<Profile/>}></Route>
            <Route path='Order' element={<Order/>}></Route>
            <Route path='Whishlist' element={<Whishlist/>}></Route>
            <Route path='Complaint' element={<Complaint/>}></Route>

        </Routes>
    </div>
  )
}

export default MenuRoutes
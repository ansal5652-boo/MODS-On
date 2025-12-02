import React from 'react'
import { Route, Routes } from 'react-router-dom'
import AdminHome from '../Admin/AdminHome'
import GuestHome from '../Guest/GuestHome'
import Signup from '../Guest/Signup'
import Newsignin from '../Guest/Newsignin'
import Userhome from '../User/Userhome'
import Sellersign from '../Seller/Sellersign'
import Cart from '../Cart/Cart'
import Menu from '../Profile/Menu'
import Sellerdashbord from '../Seller/Sellerdashbord'
import Sellerhome from '../Seller/Sellerhome'
import View from '../User/Pages/View'
import Products from '../User/Pages/Products'
import PaymentGateway from '../User/Pages/Payment'
import Categories from '../User/Categories'



const Mainroutes = () => {
  return (
    <div>
        <Routes>
            <Route path="admin/*" element={<AdminHome/>}></Route>
            <Route path="/*" element={<GuestHome/>}></Route>
             <Route path='Signup' element={<Signup/>}></Route>
             <Route path='Newsignin' element={<Newsignin/>}></Route>
             <Route path="User/*" element={<Userhome/>}></Route>
               <Route path='Sellerdashbord' element={<Sellerdashbord />}></Route>
                <Route path='Sellersign' element={<Sellersign />}></Route>
                <Route path='Sellerhome/*' element={<Sellerhome />}></Route>
                 <Route path='Cart' element={<Cart/>}></Route>
                    <Route path='/Menu/*' element={<Menu/>}></Route>
                       <Route path="/View/:id" element={<View />} />
                    <Route path='Products' element={<Products/>}></Route>
                  <Route path="/Categories/:id" element={<Categories />} />
                    <Route path="/payment/:Booking_ID" element={<PaymentGateway />} />

        </Routes>
    </div>
  )
}

export default Mainroutes
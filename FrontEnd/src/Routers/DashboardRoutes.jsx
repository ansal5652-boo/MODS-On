import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Reviews from '../Admin/Reviews'
import Complaint from '../Admin/Complaint'
import District from '../Admin/District'
import Overview from '../Admin/Overview'
import Category from '../Admin/Category'
import CarCategory from '../Admin/CarCategory'


const DashboardRoutes = () => {
  return (
    <div>
      <Routes>

          <Route path='/*' element={<Overview/>}></Route>
         <Route path='Complaint' element={<Complaint/>}></Route>
            <Route path='Reviews' element={<Reviews/>}></Route>
                <Route path='District' element={<District/>}></Route>
                <Route path='Category' element={<Category/>}></Route>
                <Route path='CarCategory' element={<CarCategory/>}></Route>

               
                 


                
              


      </Routes>
    </div>
  )
}

export default DashboardRoutes
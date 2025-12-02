import React, { useState } from 'react'
import styles from "./AdminHome.module.css"
import Sidebar from './Components/Sidebar'
import DashboardRoutes from '../Routers/DashboardRoutes'

const AdminHome = () => {
 
  


  return (
    <div className={styles.adminbg}>
      
      <div >
        <DashboardRoutes/>
        <Sidebar/>
      </div>
    
    </div>
  )
}

export default AdminHome
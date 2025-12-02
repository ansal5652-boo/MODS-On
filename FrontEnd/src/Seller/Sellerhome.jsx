import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import styles from "./Sellerhome.module.css"
import SellerRoutes from '../Routers/SellerRoutes'

const Sellerhome = () => {
  const [line,setLine]=useState("")
  const navigate =useNavigate()
  const click=()=>{
    navigate('/Guest')
  }
  return (
     <div className={styles.container}>
           <div className={styles.container1}>
        
        
                   <div className={styles.main}>
                       <div className={styles.name}>
                           <div className={styles.font}>Gear GO <br></br><div className={styles.subfont}>Spare Expert</div></div>
                       </div>
                     <button className={styles.singup} onClick={click}>
                       <div className={styles.singfont}>Log Out</div></button>
                   </div>

                   <div className={styles.bar} >
                    <Link to="/Sellerhome/Home" className={styles.link} onClick={()=> setLine("Home")}>Home<div className={` ${line==="Home"? styles.line2:""} `}></div></Link>
                    <Link to="/Sellerhome/AddProduct" className={styles.link} onClick={()=> setLine("Add Product")}>Add Product<div className={` ${line==="Add Product"? styles.line2:""} `}></div></Link> 
                    <Link to="/Sellerhome/Orders" className={styles.link} onClick={()=> setLine("Orders")}>Orders<div className={` ${line==="Orders"? styles.line2:""} `}></div></Link>
                    <Link to="/Sellerhome/Complaints" className={styles.link} onClick={()=> setLine("Complaints")}>Complaints<div className={` ${line==="Complaints"? styles.line2:""} `}></div></Link> 
                    <Link to="/Sellerhome/Reviews" className={styles.link} onClick={()=> setLine("Reviews")}>Reviews<div className={` ${line==="Reviews"? styles.line2:""} `}></div></Link> 
                   </div>

                   <div><SellerRoutes/></div>

                   </div>
                   </div>
  )
}

export default Sellerhome
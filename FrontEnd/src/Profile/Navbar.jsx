import React, { useState } from 'react'
import styles from "./Navbar.module.css"
import { Link } from 'react-router-dom'
const Navbar = () => {
  const [line,setLine]=useState("")

  return (
    <div>
      <div className={styles.main}>
       
       <Link to="/Menu/profile" className={styles.links} onClick={()=> setLine("profile")}>Profile 
       <div className={` ${line==="profile"? styles.line2:""} `}></div></Link>


       <Link to="/Menu/Order" className={styles.links} onClick={()=> setLine("order")}>Orders 
       <div className={`${line==="order" ? styles.line2:""}`}></div></Link>


       <Link to="/Menu/Whishlist" className={styles.links} onClick={()=> setLine("whishlist")}>Whishlist 
       <div className={`${line==="whishlist" ? styles.line2:""}`}></div></Link>

       <Link to="/Menu/Complaint" className={styles.links} onClick={()=> setLine("Complaint")}>Complaint 
       <div className={`${line==="Complaint" ? styles.line2:""}`}></div></Link>

      </div>
    </div>
  )
}

export default Navbar
import React, { useState } from 'react'
import styles from "./Sidebar.module.css"
import { MdLocationSearching, MdOutlineAutoGraph, MdOutlineReviews, MdOutlineSpeed, MdOutlineWindow } from 'react-icons/md'
import { Link } from 'react-router-dom'
import { CgProfile } from 'react-icons/cg'
import { FaCar, FaPowerOff, FaRegCommentAlt } from 'react-icons/fa'
import { LuMapPinned } from 'react-icons/lu'
import { BiCategory } from "react-icons/bi";
const Sidebar = () => {
 
  return (
    <div className={styles.main} >
     <div  className={styles.adminbox}>
      <div className={styles.profile}><Link to={"/admin"}  ><CgProfile  color='white'/></Link></div>
      <div className={styles.admintxt}>Admin</div>
     </div>
    <div>


     <div className={styles.btn2}><Link to={"/admin/Complaint"}  >
     <div className={styles.icon}><FaRegCommentAlt /></div>
     <div className={styles.txt}>Complaint</div>
     </Link></div>


     <div className={styles.btn2}><Link to={"/admin/Reviews"}  >
     <div className={styles.icon}><MdOutlineReviews /></div>
     <div className={styles.txt}>Reviews</div>
     </Link></div>


       <div className={styles.btn2}><Link to={"/admin/District"}  >
      <div className={styles.icon}><LuMapPinned /></div>
      <div className={styles.txt}>District</div>
      </Link></div>



      <div className={styles.btn2}><Link to={"/admin/Category"}  >
      <div className={styles.icon}><BiCategory /></div>
      <div className={styles.txt}>Category</div>
      </Link></div>

      <div className={styles.btn2}><Link to={"/admin/CarCategory"}  >
      <div className={styles.icon}><FaCar /></div>
      <div className={styles.txt}>Car Category</div>
      </Link></div>



      

      

<div ><Link to={"/guest"}>
<div className={styles.logbtn}><FaPowerOff/></div></Link></div>


    </div>
     
    </div>
  )
}

export default Sidebar
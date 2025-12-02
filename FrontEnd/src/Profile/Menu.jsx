import React from 'react'
import Navbar from './Navbar'
import styles from "./Main.module.css"
import { CiSearch } from 'react-icons/ci'
import { useNavigate } from 'react-router-dom'
import MenuRoutes from '../Routers/MenuRoutes'

const Menu = () => {
  const navigate=useNavigate()

  
  const click=()=>{
    navigate('/')
  }

  return (
    <div className={styles.container}>
       <div className={styles.main}>
          <div className={styles.name}>
          <div className={styles.font}>Gear GO <br></br><div className={styles.subfont}>Spare Expert</div></div>
      
      
           <div ><input type='text' placeholder='search'className={styles.search1}/>
          <div className={styles.searchbox}>
          <div className={styles.searchicon}><CiSearch /></div></div></div>
           <button className={styles.singup} onClick={click}>
           <div className={styles.singfont}>Log Out</div></button>
          </div>         
          </div>
      <Navbar />
      <MenuRoutes/>
    </div>
  )
}

export default Menu
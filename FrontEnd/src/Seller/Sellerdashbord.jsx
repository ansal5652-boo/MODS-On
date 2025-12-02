import React from 'react'
import styles from "./Sellerdashbord.module.css"
import { useNavigate } from 'react-router-dom'

const Sellerdashbord = () => {
  const navigate =useNavigate()

   const click=()=>{
    navigate('/SellerLog')
  }

  const click1=()=>{
    navigate('/Sellersign')
  }
  return (
     <div className={styles.container}>
       <div className={styles.container1}>
    
    
               <div className={styles.main}>
                   <div className={styles.name}>
                       <div className={styles.font}>Gear GO <br></br><div className={styles.subfont}>Spare Expert</div></div>
                   </div>
                    <button className={styles.search1} onClick={click1}>Start Selling</button>
               </div>

               <div className={styles.main2}>
                <div className={styles.flex}>
                  <div className={styles.bor}> 
                    <p className={styles.txt}>Become a Gear Go Seller</p>
                  <p  className={styles.txt1}>and sell to 50 Crore+ customers</p></div>
                  <div className={styles.photo}></div>
                  </div>
                  <div className={styles.ref}></div>
               </div>
              
               
    
    </div>
    </div>
  )
}

export default Sellerdashbord
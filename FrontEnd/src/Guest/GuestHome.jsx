import React from 'react'
import styles from "./GuestHome.module.css"
import { IoCartSharp, IoMenu } from 'react-icons/io5'
import "react-responsive-carousel/lib/styles/carousel.min.css"; // requires a loader
import { Carousel } from 'react-responsive-carousel';
import { Link, useNavigate } from 'react-router-dom'
const GuestHome = () => {
  const navigate =useNavigate()

  const click=()=>{
    navigate('/Signup')
  }
  const click1=()=>{
    navigate('/Sellerdashbord')
  }
  return (
    <div className={styles.container}>
   <div className={styles.container1}>


           <div className={styles.main}>
               <div className={styles.name}>
                   <div className={styles.font}>Gear GO <br></br><div className={styles.subfont}>Spare Expert</div></div>
               </div>
            <button className={styles.search1} onClick={click1} >Become A Seller</button>
             <button className={styles.singup} onClick={click}>
               <div className={styles.singfont}>Log In</div></button>

               <div className={styles.cart}><IoCartSharp/></div>
               <div  className={styles.menu}><IoMenu /></div>
           </div>
           




           <div className={styles.main2}>

            <Carousel  showArrows={false} showStatus={false} showThumbs={false}
            autoPlay infiniteLoop interval={5000}stopOnHover={false}>

        <Link to="Signup">  <div  className={styles.mainview} >
                <div className={styles.offerimage1}></div>
            </div></Link>

            
       <Link to="Signup">     <div  className={styles.mainview} >
            <div className={styles.offerimage2}></div>        
            </div></Link>

        <Link to="Signup">          <div  className={styles.mainview} >
            <div className={styles.offerimage3}></div>        
            </div></Link>


            

           </Carousel>
           

          </div>
          
          <div className={styles.mainview1}>

            <div className={styles.carview}>
          <div>Thar</div>
          <div>Thar Roxx</div>
          <div> Crysta</div>
          <div> Hycross</div>
          <div>Swift</div>
          <div>Polo</div>
          </div>

          <div  className={styles.carview1}>

            <div className={styles.cars}></div>
            <div className={styles.cars1}></div>
            <div className={styles.cars2}></div>
          </div>

          </div>

        
         

          <div className={styles.policy}></div>





           </div>
       </div>
  )
}

export default GuestHome
import React, { useEffect, useState } from 'react'
import styles from "./Userhome.module.css"
import { IoCartSharp, IoMenu } from 'react-icons/io5'
import "react-responsive-carousel/lib/styles/carousel.min.css"; // requires a loader
import { Carousel } from 'react-responsive-carousel';
import { Link, useNavigate } from 'react-router-dom'
import { CiSearch } from 'react-icons/ci'
import Navbar from './Navbar'
import axios from 'axios';
import Products from './Pages/Products';
const Userhome = () => {
   const [products, setProducts] = useState([])

  const navigate =useNavigate()

  const click=()=>{
    navigate('/')
  }
  
  const click1=()=>{
    navigate('/Cart')
  }

   const click2=()=>{
    navigate('/Menu')
  }

   const handleproducthome =(id)=>{
     navigate(`/View/${id}`);
    }


    const fetchProducts = async () => {
        try {
            const res = await axios.get("http://localhost:5000/User");
            console.log(res.data);
            setProducts(res.data);
        } catch (err) {
            console.error("Frontend error:", err);
        }
    }
    

  useEffect(()=>{
    fetchProducts();
  },[])



  return (
    <div className={styles.container}>
   <div className={styles.container1}>


           <div className={styles.main}>
               <div className={styles.name}>
                   <div className={styles.font}>Gear GO <br></br><div className={styles.subfont}>Spare Expert</div></div>
               </div>

                   <div ><input type='text' placeholder='search'className={styles.search1}/>
                   <div className={styles.searchbox}>
                    <div className={styles.searchicon}><CiSearch /></div></div></div>
             <button className={styles.singup} onClick={click}>
               <div className={styles.singfont}>Log Out</div></button>
             <button onClick={click1} className={styles.cart}><IoCartSharp/></button> 
               <button  className={styles.menu} onClick={click2}><IoMenu /></button>
           </div>
           




          <div className={styles.main2}>
           <Carousel
  showArrows={false}
  showStatus={false}
  showThumbs={false}
  autoPlay 
  infiniteLoop
  interval={4000}
  stopOnHover={false}
> 
  {products.slice(0, 3).map((product) => (
    <div className={styles.mainview} key={product._id} onClick={() => handleproducthome(product._id)}>
      <img 
        src={`http://localhost:5000${product.Image}`}
        alt={product.ProductName}
       
      />
    </div>
  ))}
</Carousel>


           

          </div>
          
          <div className={styles.mainview1}>

           
        
            <Navbar/> 

          <div  className={styles.carview1}>

            <div className={styles.cars}></div>
            <div className={styles.cars1}></div>
            <div className={styles.cars2}></div>
          </div>

          </div>

           <div className={styles.carview}>
            <button className={styles.viewmore} onClick={() => navigate('/Products ')}>View More </button>
           </div>
        
          
          

          <div className={styles.about}></div>
          <div className={styles.policy}></div>
          <div className={styles.car}></div>
        




           </div>
       </div>
  )
}

export default Userhome
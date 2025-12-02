import React, { useEffect, useState } from 'react'
import styles from "./Pages.module.css"
import { CiSearch } from 'react-icons/ci'
import axios from 'axios';


const Home = () => {

  const [products, setProducts] = useState([]);

  useEffect(() => {
  const fetch_prdts = async () => {
    try {
      const sellerId = sessionStorage.getItem("Sid");

      if (!sellerId) {
        console.log("Seller ID missing.");
        return;
      }

      const res = await axios.get(`http://localhost:5000/Sellerhome/Home/${sellerId}`);

      setProducts(res.data);
      console.log(products);
      
    } catch (err) {
      console.error("Frontend error:", err);
    }
  };

  fetch_prdts();
}, []);


const handleDelete = async (id) => {
  try {
    await axios.delete(`http://localhost:5000/product/${id}`);
    setProducts(prev => prev.filter(item => item._id !== id));
    alert("deleted")
  } catch (err) {
    console.error("Error deleting item:", err);
  }
};

  return (
    <div>
      <div className={styles.main}>
        <div className={styles.list}>List</div>
        <div  ><input type="text" placeholder='Search Product' className={styles.search}/></div>
        <button className={styles.searchicon}><CiSearch /> </button>
      </div>

      <div className={styles.main2}>
      {products.map((item) => (
        <div className={ styles.inventory} key={item.id}>
       <img
          src={`http://localhost:5000${item.Image}`}
          alt={item.ProductName}
          className={styles.imgproduct}
          />

      <p className={styles.phead}>{item.ProductName}</p>
      <p className={styles.pbrand}>Brand: {item.BrandName}</p>
      <p className={styles.pprice}>Stock: {item.Stock}</p>
      <p className={styles.pprice}>Price: ₹{item.Price}</p>
      <button className={styles.deleteproduct} onClick={()=>handleDelete(item._id)}>Remove</button>
      </div>
      
  ))}


        </div>

        

      
    </div>
  )
}

export default Home
import React, { useEffect, useState } from 'react';
import styles from "./Navbar.module.css";
import { CiSearch } from 'react-icons/ci';
import { IoCartSharp, IoMenu } from 'react-icons/io5';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';

const Categories = () => {
  const navigate = useNavigate();
  const { id } = useParams(); 
  const [categoryData, setCategoryData] = useState();
  const [products, setProducts] = useState([])

    const click3 =(id)=> navigate(`/View/${id}`);

        const fetchProducts = async () => {
            try {
                const res = await axios.get("http://localhost:5000/View");
                console.log(res.data);
                setProducts(res.data);
            } catch (err) {
                console.error("Frontend error:", err);
            }
        }

        useEffect(() => {
            fetchProducts();
        }, [])

 

  useEffect(() => {
    const fetchCategory = async () => {
      try {
         const res = await axios.get(`http://localhost:5000/Categories/${id}`);
        setCategoryData(res.data);
        
        
       
        
      } catch (error) {
        console.error("Error fetching category data:", error);
      }
    };

    if (id) fetchCategory();
  }, [id]);


  return (
    <div>
      <div className={styles.main1}>
              <div className={styles.name}>
                <div className={styles.font}>
                  Gear GO <br />
                  <div className={styles.subfont}>Spare Expert</div>
                </div>
              </div>
      
              <div>
                <input type='text' placeholder='search' className={styles.search1} />
                <div className={styles.searchbox}>
                  <div className={styles.searchicon}><CiSearch /></div>
                </div>
              </div>
      
              <button className={styles.singup} onClick={()=>navigate('/')}>
                <div className={styles.singfont}>Log Out</div>
              </button>
              <button onClick={()=>navigate('/Cart')} className={styles.cart}><IoCartSharp /></button>
              <button className={styles.menu} onClick={()=>navigate('/Menu')}><IoMenu /></button>
            </div>


            <div className={styles.main2}>
              <div className={styles.sidebox}>
                <button className={styles.carbtn}>Thar</button>
                <button className={styles.carbtn}>Thar Roxx</button>
                <button className={styles.carbtn}>Hycross</button>
                <button className={styles.carbtn}>Crysta</button>
                <button className={styles.carbtn}>Swift</button>
                <button className={styles.carbtn}>Polo</button>
              </div>


          <div className={styles.mainbox}>
            
  {categoryData && categoryData.length > 0 ? (
    categoryData.map((product) => (
      <div key={product._id} className={styles.product}  onClick={()=>click3(product._id)} >
      
       <div className={styles.img}>
        {product.Image ? (
          <img
          src={`http://localhost:5000${product.Image}`}
          alt={product.ProductName}
          style={{ width: "100%", height: "100%", objectFit: "contain" }}
          />
          ) : (
          <p>Loading image...</p>
          )}
          </div>
          <div className={styles.name}>{product.ProductName}</div>
          <div className={styles.price}>₹{product.Price}</div>
      </div>
    ))
  ) : (
    <p>No products found for this category.</p>
  )}
</div>

      </div>
    </div>
  );
};

export default Categories;

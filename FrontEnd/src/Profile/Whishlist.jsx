import React, { useEffect, useState } from 'react'
import styles from "./Main.module.css"
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Whishlist = () => {
  const [wishdata, setWishdata] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchWishlist();
  }, []);

  const fetchWishlist = async () => {
    try {
      const user_ID = sessionStorage.getItem("Uid");
      const res = await axios.get(`http://localhost:5000/Menu/Whishlist/${user_ID}`);
      console.log(res.data);
      setWishdata(res.data);
    } catch (err) {
      console.error("Frontend Error:", err);
    }
  };

  const handledelete = async (_id) =>{
    try{
        await axios.delete(`http://localhost:5000/Menu/Whishlist/${_id}`);
        fetchWishlist();
    }
    catch (err){
        console.error("Fronend error",err);
    }
  };

  const handleCart = async (wishlistItemId) =>{
    try{
        await axios.post(`http://localhost:5000/Menu/Whishlist/add_to_cart/${wishlistItemId}`);
        fetchWishlist();
        alert("Item moved to cart");
    }
    catch(err){
        console.error("Frontend Error",err);
    }
  };

  return (
    <div className={styles.main1}>

      {wishdata.length === 0 ? (
        <p style={{ textAlign: "center", marginTop: "50px" }}>
          No wishlist items available
        </p>
      ) : (
        wishdata.map((item) => (
          <div key={item._id} className={styles.class}>

          
            <div className={styles.box1}>
              <img
                src={`http://localhost:5000${item.Product_ID.Image}`}
                alt={item.Product_ID.ProductName}
                className={styles.wishimg}
                
              />
               </div>
               <div className={styles.box3}>
              <p className={styles.pname}>{item.Product_ID.ProductName}</p>
              <p className={styles.pbrand}>Brand : {item.Product_ID.BrandName}</p>
              <p className={styles.pprice}>Price : ₹{item.Product_ID.Price}</p>
              </div>
           

            
              
              <div className={styles.box2}>
              <button
                className={styles.wcart}
                onClick={() => handleCart(item._id)}
              >
                Add To Cart
              </button>

              <button
                className={styles.wbuy}
                onClick={() => navigate(`/View/${item.Product_ID._id}`)}
              >
                Buy Now
              </button>

              <button
                className={styles.wremove}
                onClick={() => handledelete(item._id)}
              >
                Remove
              </button>
            </div>

          </div>
        ))
      )}
    </div>
  );
};

export default Whishlist;

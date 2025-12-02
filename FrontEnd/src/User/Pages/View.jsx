import React, { useEffect, useState } from 'react'
import styles from "./Pages.module.css"
import { CiSearch } from 'react-icons/ci'
import { IoCartSharp, IoMenu } from 'react-icons/io5'
import { useNavigate, useParams } from 'react-router-dom'  
import axios from 'axios'

const View = () => {
  const navigate = useNavigate();
  const { id } = useParams();


  const [product, setProduct] = useState(null);

  const click = () => navigate('/');
  const click1 = () => navigate('/Cart');
  const click2 = () => navigate('/Menu');

 const fetchproduct = async () => {
  try {
    const res = await axios.get(`http://localhost:5000/View/${id}`);
    console.log(res.data);
    setProduct(res.data); 
  } catch (err) {
    console.error("Front-end fetch error:", err);
  }
};

useEffect(() => {
  if (id) fetchproduct();
}, [id]);


const handleCart = async (ProductId) =>{
        console.log("Current Product:",ProductId);
       
       
        const UserId = sessionStorage.getItem('Uid');



        try{
            const data = {
                User_id: UserId,
                product_id: ProductId,  
                cart_status : "Added",
                cart_quantity: 1,
                Amount: product.Price,
            };
        
        const res = await axios.post("http://localhost:5000/View", data)
        console.log("Booking and Cart :",res.data);
        
        
        alert("Added to cart")
        }
        catch (err){
            console.error("FrontEnd Error",err);
            
        } 
    };

    const handleBuyNow = async () => {
  const UserId = sessionStorage.getItem("Uid");

  if (!UserId) {
    alert("Please login first");
    return;
  }

  try {
    const data = {
      User_id: UserId,
      product_id: product._id,
      quantity: 1
    };

    const res = await axios.post("http://localhost:5000/purchase", data);
    console.log("Purchase Response:", res.data);


    navigate(`/Payment/${res.data.booking._id}`); 

  } catch (err) {
    console.error("Buy Now Error:", err);
    alert("Purchase failed");
  }
};

const handleWishlist =  async (ProductId) =>{

  const UserID = sessionStorage.getItem('Uid');
  console.log("productid",ProductId);
  console.log("userid",UserID);

  try{
      const data = {
          User_ID: UserID,
          Product_ID: ProductId,
         
      }

      const res = await axios.post("http://localhost:5000/View/Whishlist", data)
      console.log(res.data);
      alert("wishlisted")
  }
  catch(error){
      console.error("Frontend Error",error);
      
  }
};


  return (
    <div>
      <div className={styles.main}>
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

        <button className={styles.singup} onClick={click}>
          <div className={styles.singfont}>Log Out</div>
        </button>
        <button onClick={click1} className={styles.cart}><IoCartSharp /></button>
        <button className={styles.menu} onClick={click2}><IoMenu /></button>
      </div>

      <div className={styles.main2}>
        <div className={styles.display}>
          <div className={styles.imgcls}>
            <div className={styles.imgview}>
              {product?.Image ? (
                <img
                  src={`http://localhost:5000${product.Image}`} // <-- fixed image source
                  alt={product.ProductName}
                  style={{ width: "100%", height: "100%", objectFit:'contain' }}
                />
              ) : (
                <p>Loading image...</p>
              )}
            </div>
          </div>

          <div className={styles.des}>
            {product ? (
              <div style={{ padding: "70px" }}>
                <h2 className={styles.head}>{product.ProductName}</h2>
                <h4 className={styles.brand}>Brand: {product.BrandName}</h4>
                <p className={styles.type}>Type : {product?.Category?.categoryName}</p>
                <p className={styles.type}>Car Type : {product?.CarCategory?.carcategoryName}</p>

                <p className={styles.highlight}>Product Highlights :</p>
                <div className={styles.higlightbox}>
                  <p style={{ marginTop: "10px" }}>{product.Description}</p>
                </div>

                <h3 className={styles.price1}>₹{product.Price} /-</h3>
              </div>
            ) : (
              <p>Loading details...</p>
            )}
          </div>
        </div>

        <div className={styles.main3}>
          <div className={styles.display1}>
            <button className={styles.btncart} onClick={()=>handleCart(product._id)}>Add To Cart</button>
            <button className={styles.btnwhish} onClick={()=>handleWishlist(product._id)}>Save for Later</button>
            <button className={styles.btnbuy} onClick={handleBuyNow}>Buy Now</button>
           

          </div>
            
        </div>

             <div className={styles.main4}>
            <div className={styles.about1}></div>
            <div className={styles.policy}></div>
            <div className={styles.cars}></div>
            </div>
       
      </div>
       
    </div>
  )
}

export default View

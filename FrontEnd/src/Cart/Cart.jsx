import React, { useEffect, useState } from 'react'
import styles from "./Cart.module.css"
import { CiSearch } from 'react-icons/ci'
import { MdDelete } from 'react-icons/md'
import { ImProfile } from 'react-icons/im'
import { FaHeart, FaRegHeart } from 'react-icons/fa'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { IoShieldCheckmark } from 'react-icons/io5'
import { BsFillCartCheckFill } from "react-icons/bs";

const Cart = () => {
  const navigate = useNavigate();
  const [cartdatas, setCartdatas] = useState([]);
  const [quantities, setQuantities] = useState({});
  const [total, setTotal] = useState(0);
  const [subtotal, setSubtotal] = useState(0);
  const [discount, setDiscount] = useState(0);
  const [protectionFee, setProtectionFee] = useState(0);
  const [booking, setBooking] = useState(null);
  const [product, setProduct] = useState(null);

  // -------------------------------------------
  // FETCH CART ITEMS
  // -------------------------------------------
  const fetchCartItems = async () => {
    try {
      const UID = sessionStorage.getItem("Uid");
      const res = await axios.get(`http://localhost:5000/Cart/${UID}`);

      const carts = res.data.cart || [];
     setCartdatas(carts);

    if (carts.length > 0) {
    const bookingId =
    carts[0]?.Booking_id?._id ||
    carts[0]?.Booking_id ||
    null;
    console.log(bookingId);
    

   setBooking(bookingId);
}


      const initialQuantities = {};
      carts.forEach(item => {
        initialQuantities[item._id] = 1;
      });
      setQuantities(initialQuantities);
    } catch (err) {
      console.error("Frontend Error:", err);
    }
  };

  useEffect(() => {
    fetchCartItems();
  }, []);

  // -------------------------------------------
  // CALCULATE TOTAL
  // -------------------------------------------

  useEffect(() => {
    if (cartdatas.length === 0) return;

    const subtotalAmount = cartdatas.reduce((acc, item) => {
      const price = item.product_id.Price || 0;
      const qty = quantities[item._id] || 1;
      return acc + price * qty;
    }, 0);

    const discountAmount = subtotalAmount * 0.20;
    const protection = subtotalAmount * 0.03;
    const finalTotal = subtotalAmount - discountAmount + protection;

    setSubtotal(subtotalAmount);
    setDiscount(discountAmount);
    setProtectionFee(protection);
    setTotal(finalTotal);
  }, [cartdatas, quantities]);

  // -------------------------------------------
  // UPDATE BOOKING TOTAL ON BACKEND
  // -------------------------------------------

  useEffect(() => {
    if (!booking) return;

    const updateBooking = async () => {
      try {
       await axios.patch(`http://localhost:5000/Cart/${booking}`, {
       Amount: subtotal,
       Discount: discount,
       ProtectionFee: protectionFee,
       Total: total
      });


        console.log("Updated Booking:", booking);
      } catch (err) {
        console.error("Error updating booking:", err);
      }
    };

    updateBooking();
  }, [total, booking]);

  // -------------------------------------------
  // QUANTITY HANDLERS
  // -------------------------------------------
  
  const IncreaseQNTY = (id, stock) => {
    if (quantities[id] >= stock) {
      alert(`Only ${stock} available`);
      return;
    }
    setQuantities(prev => ({
      ...prev,
      [id]: prev[id] + 1
    }));
  };

  const DecreaseQNTY = (id) => {
    setQuantities(prev => ({
      ...prev,
      [id]: prev[id] > 1 ? prev[id] - 1 : 1,
    }));
  };

  // -------------------------------------------
  // DELETE ITEM
  // -------------------------------------------
  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/Cart/${id}`);
      setCartdatas(prev => prev.filter(item => item._id !== id));
    } catch (err) {
      console.error("Error deleting item:", err);
    }
  };

  // -------------------------------------------
  // PAYMENT REDIRECT
  // -------------------------------------------
  const handleBooking = () => {
    if (!booking) {
      alert("Booking ID missing!");
      return;
    }
    navigate(`/payment/${booking}`);
  };

   const click2 = () => navigate('/Menu/Order');

 

  return (
   <div>
    <div className={styles.main}>
    <div className={styles.name}>
    <div className={styles.font}>Gear GO <br></br><div className={styles.subfont}>Spare Expert</div></div>


     <div ><input type='text' placeholder='search'className={styles.search1}/>
    <div className={styles.searchbox}>
    <div className={styles.searchicon}><CiSearch /></div></div></div>
    </div>         

     <div className={styles.box}>
        <button className={styles.profile} onClick={() => navigate('/Menu/Whishlist')}><FaHeart /></button>
        <button className={styles.profile} onClick={click2}><ImProfile /></button>
      </div>
    

    </div>

   
     <div className={styles.container}>
        <div className={styles.display}>
          <div className={styles.main1}>
            {cartdatas.map((item) => (
              <div className={styles.item} key={item._id}>
                <div className={styles.display1}>
                  <div className={styles.cls}>
                    <img
                      src={`http://localhost:5000${item.product_id.Image}`}
                      alt={item.product_id.ProductName}
                      style={{ width: "100%", height: "100%", objectFit: 'contain' }}
                    />
                </div>
               <div className={styles.cls1}>
               <p className={styles.head}>{item.product_id.ProductName}</p> 
               <p  className={styles.brand}>Brand:{item.product_id.BrandName}</p>
                
                <p className={styles.brand}>Seller : Gear Go</p>
                <p className={styles.price}>₹ {item.product_id.Price}</p>

               <div className={styles.display3}> 
                 <button className={styles.qntyBTNS} onClick={()=> DecreaseQNTY(item._id)}>-</button>
                 <div >  {quantities[item._id]}</div>
                <button className={styles.qntyBTNS} onClick={()=> IncreaseQNTY(item._id,item.product_id.Stock)}>+</button>
                 
                 
               </div>
               </div>

            <button className={styles.remove} onClick={()=>handleDelete(item._id)}><MdDelete /></button>
            </div>
            </div>
            ))
         }
            
        </div>


        <div className={styles.main2}>
           <h3 className={styles.pricedetails}>Price Details</h3>
          <div className={styles.otherprice}>Price : ₹ {subtotal.toFixed(2)}</div>
          <div className={styles.discount}>Discount : - ₹ {discount.toFixed(2)}</div>
          <div className={styles.otherprice}>Protection Fee : ₹ {protectionFee.toFixed(2)}</div>
          <hr />
          <h3 className={styles.pricedetails}>Total : ₹ {total.toFixed(2)}</h3>
          <hr/>
          <div className={styles.discount1}>You will save {discount.toFixed(2)} on this order </div>

           

        </div>
         <button className={styles.btn} onClick={handleBooking} >Place Order</button>
          
         

        </div>
         <div>
            <div className={styles.shield}><IoShieldCheckmark /> </div>
            <div className={styles.last}> Safe and Secure Payments.Easy returns .<br></br>100% Authentic products.</div>
          </div>

       
    </div>
    

    
        



</div>

  )
}

export default Cart
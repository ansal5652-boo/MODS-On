import React, { useEffect, useState } from 'react';
import styles from "./Main.module.css";
import axios from 'axios';

const Order = () => {

  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const fetchOrders = async () => {
      const user_id = sessionStorage.getItem("Uid");

      if (!user_id) {
        console.log(" No User ID found in sessionStorage");
        return;
      }

      try {
        const res = await axios.get(`http://localhost:5000/Menu/Order/${user_id}`);
        setOrders(res.data.orders || []);
        console.log("Fetched Orders:", res.data.orders);
      } catch (error) {
        console.error("Error fetching orders:", error);
      }
    };

    fetchOrders();
  }, []);

  return (
    <div className={styles.main1}>
      
        
           { orders.map((item, index) => (
            <div className={styles.class}>
            <div key={index}  className={styles.flexx}>
              <img
                      src={`http://localhost:5000${item.product_id?.Image}`}
                      alt={item.product_id.ProductName}
                      className={styles.imgorder}
                    />
                    <div className={styles.ordermain}>
              <p className={styles.orderhead}>{item.product_id?.ProductName}</p>
              <p className={styles.orderbrand}>Brand: {item.product_id?.BrandName}</p>
                 </div>
                 <div className={styles.ordersub}>
              <p className={styles.orderprice}>₹ {item.product_id?.Price}</p>
              <p className={styles.orderdate}>Ordered on: {item.Booking_id?.Date}</p>
              </div>
              </div>
           
              </div>
          ))  
        }
    

    
    </div>
  );
};

export default Order;

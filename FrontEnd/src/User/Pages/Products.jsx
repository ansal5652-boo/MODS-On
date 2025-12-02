    import React, { useEffect, useState } from 'react'
    import styles from "./Pages.module.css"
    import { CiSearch } from 'react-icons/ci'
    import { IoCartSharp, IoMenu } from 'react-icons/io5'
    import { useNavigate } from 'react-router-dom'
    import axios from 'axios'

    const Products = () => {
        const navigate = useNavigate()
        const [products, setProducts] = useState([])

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

        const click = () => navigate('/')
        const click1 = () => navigate('/Cart')
        const click2 = () => navigate('/Menu')
        const click3 =(id)=> navigate(`/View/${id}`);

        return (
            <div>
                <div className={styles.main}>
                    <div className={styles.name}>
                        <div className={styles.font}>
                            Gear GO
                            <br />
                            <div className={styles.subfont}>Spare Expert</div>
                        </div>
                    </div>

                    <div>
                        <input type='text' placeholder='Search' className={styles.search1} />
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
                    <div className={styles.display2}  >
                        {products.length > 0 ? (
                            products.map((product, index) => (
                                <div className={styles.product} key={index}  onClick={()=>click3(product._id)}>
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
                            <p>Loading products...</p>
                        )}
                    </div>
                 <div className={styles.about}></div>
                <div className={styles.policy}></div>
                <div className={styles.cars}></div>
                </div>

            
                
            </div>
        )
    }

    export default Products

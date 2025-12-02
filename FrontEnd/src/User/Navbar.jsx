import React, { useEffect, useState } from 'react';
import styles from "./Navbar.module.css";
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Navbar = () => {
  const [categoryData, setCategoryData] = useState([]);
  const navigate = useNavigate();

  const userId = sessionStorage.getItem("Uid");
  if (!userId) {
    console.log("No user found");
    return null; 
  }

  
  const fetchCategory = async () => {
    try {
      const res = await axios.get("http://localhost:5000/admin/Category");
      setCategoryData(res.data);
      console.log("Fetched categories:", res.data);
    } catch (err) {
      console.log("Error fetching categories:", err);
    }
  };

  useEffect(() => {
    fetchCategory();
  }, []);

  
  const handleCategoryClick = (categoryId) => {
    navigate(`/Categories/${categoryId}`);
  
     
  };

  return (
    <div className={styles.main}>
      {categoryData.length > 0 ? (
        categoryData.map((cat) => (
          <div key={cat._id}>
            <button
              className={styles.btn}
              onClick={() => handleCategoryClick(cat._id)}
            >
              {cat.categoryName}
            </button>
           
          </div>
        ))
      ) : (
        <p>Loading categories...</p>
      )}
    </div>
  );
};

export default Navbar;

import React, { useEffect, useState } from 'react';
import styles from "./Pages.module.css";
import axios from 'axios';
import { FormControl, InputLabel, MenuItem, Select } from '@mui/material';

const AddProduct = () => {
  const [product, setProduct] = useState("");
  const [brand, setBrand] = useState("");
  const [des, setDes] = useState("");
  const [category, setCategory] = useState("");
  const [carcategory, setCarcategory] = useState("");
   const [stock, setStock] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [categorydata,setCategorydata]=useState([]);
  const [carcategorydata,setCarcategorydata]=useState([])

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const sellerId = sessionStorage.getItem("Sid");
      console.log(sellerId);
  
      if (!sellerId) {
        alert("Seller ID not found in session!");
        return;
      }
  
      const formdata = new FormData();
      formdata.append("ProductName", product);
      formdata.append("BrandName", brand);
      formdata.append("Description", des);
      formdata.append("Category", category);
      formdata.append("CarCategory", carcategory);
      formdata.append("Stock", stock);
      formdata.append("Price", price);
      formdata.append("SellerId", sellerId);   
      formdata.append("image", image);
  
      const res = await axios.post("http://localhost:5000/AddProduct", formdata, {
        headers: { "Content-Type": "multipart/form-data" },
      });
  
      alert("Product added successfully!");
  
      setProduct("");
      setBrand("");
      setDes("");
      setCategory("");
      setCarcategory("");
      setStock("");
      setPrice("");
      setImage(null);
      setPreview(null);
  
    } catch (err) {
      console.error("Error:", err);
      alert("Failed to add product. Try again.");
    }
  };
  

  const click = ()=>{
    setProduct("");
        setBrand("");
        setDes("");
        setCategory("");
        setCarcategory("");
        setStock("");
        setPrice("");
        setImage(null);
        setPreview(null)
  }

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      setPreview(URL.createObjectURL(file)); 
    }
  };

  const fetchcategory = async()=>{
    try{
      const res= await axios.get("http://localhost:5000/admin/category")
      setCategorydata(res.data)
      console.log(res.data);
      
      
    }
    catch(err){
      console.log("error in fetchingcategory",err);
      
    }
  }

   const fetchCarCategory = async()=>{
    try{
      const res = await axios.get("http://localhost:5000/admin/CarCategory")
      setCarcategorydata(res.data)
      console.log(res.data);
    }
    catch(err){
      console.log("error in car fetching",err);
      
    }
   }
  useEffect(()=>{
   fetchcategory();
   fetchCarCategory();

  },[])

  return (
    <div>
      <div className={styles.main}>
        <div className={styles.product}>Add Product</div>
        <div className={styles.btn}>
          <button type="submit" form="AddProduct" className={styles.btnsave} >
            Add
          </button>
          <button className={styles.btncancel} type="reset" onClick={click}>Cancel</button>
        </div>
      </div>

      <form id="AddProduct" className={styles.main2} onSubmit={handleSubmit} >
        <div className={styles.class}>
          <input 
            type="text" 
            placeholder="Product Name"
            className={styles.name} 
            value={product}
            onChange={(e) => setProduct(e.target.value)}
            required
          />
          <input 
            type="text"
            placeholder="Brand Name"
            className={styles.name}
            value={brand}
            onChange={(e) => setBrand(e.target.value)}
            required
          />
          <textarea 
            type="text"
            placeholder="Product Description"
            className={styles.des}
            value={des}
            onChange={(e) => setDes(e.target.value)}
            required
          />
          <FormControl variant="filled" sx={{ m: 1, minWidth: 300,height:70,borderRadius:5,marginTop:3,marginLeft:5 }}>
                  <InputLabel id="demo-simple-select-standard-label"  sx={{ fontSize:"15px"}}  >
                    Select Category
                  </InputLabel>
                  <Select value={category} onChange={(e)=> setCategory(e.target.value)} >
                  {
                    categorydata.map((category) =>(
                    <MenuItem key={category._id} value={category._id}>
                     {category.categoryName}
                    </MenuItem>
                     ))
                  }          
                  </Select>  
                </FormControl>

               <FormControl variant="filled" sx={{ m: 1, minWidth: 300,height:70,borderRadius:5,marginTop:3,marginLeft:5 }}>
                  <InputLabel id="demo-simple-select-standard-label"  sx={{ fontSize:"15px"}}  >
                    Select Car Category
                  </InputLabel>
                  <Select value={carcategory} onChange={(e)=> setCarcategory(e.target.value)} >
                  {
                    carcategorydata.map((carcategory) =>(
                    <MenuItem key={carcategory._id} value={carcategory._id}>
                     {carcategory.carcategoryName}
                    </MenuItem>
                     ))
                  }          
                  </Select>  
                </FormControl>

                 <input 
            type="number"
            placeholder="stock"
            className={styles.price}
            value={stock}
            onChange={(e) => setStock(e.target.value)}
            required
          />

          <input 
            type="number"
            placeholder="Price"
            className={styles.price}
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            required
          />
        </div>

        <div className={styles.class1}>
              <div >
            {preview && (
              <img
                src={preview}
                alt="Preview"
                className={styles.image}
              />
            )}
          </div>

          <input 
            type="file" 
            className={styles.signin} 
            accept="image/*"
            onChange={handleImageChange}
          />
          <button className={styles.choose}   onClick={() => document.querySelector(`.${styles.signin}`).click()}>Choose Image</button>
        </div>
      </form>
    </div>
  );
};

export default AddProduct;
import React, { useEffect, useState } from 'react'
import styles from "./AdminHome.module.css"
import axios from 'axios'
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import { IconButton, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material'

const Category = () => {
     const [category,setCategory]=useState("")
     const [categorydata,setCategorydata]=useState([])


     const handlesubmit = async (e)=>{
      e.preventDefault();
     

      try{
        const data={categoryName:category}
        await axios.post("http://localhost:5000/admin/Category",data);
        setCategory("");
         fetchCategory();
      }
      catch(err){
        console.log("error in frontend",err);
        
      }
     }

     const fetchCategory = async()=>{
      try{
        const res= await axios.get("http://localhost:5000/admin/Category")
        setCategorydata(res.data)
      }
      catch(err){
        console.log("error in fetching",err);
        
      }
     }

     useEffect(() =>{
      fetchCategory();
     },[])

     const handleDelete = async(ID)=>{
      try{
        const res =await axios.delete(`http://localhost:5000/admin/Category/${ID}`);
         setCategorydata(res.data)
      }
      catch(err){
        console.log("error in delete",err);
      }
     }

    
     
    
        const click =()=>{
            setCategory("")
        }
  return (
        <div>
        
              <div className={styles.sellertxt}>Category</div>
              <div className={styles.mainbox1}>
                      <div>
                        <input type='text' placeholder='Enter Category' value={category} onChange={(e)=>setCategory(e.target.value)} className={styles.District}/>
                      </div>
        
                      <div className={styles.btnflex}>
                        <button className={styles.savebtn} onClick={handlesubmit} >Save</button>
                        <button className={styles.cancelbtn} onClick={click}>Cancel</button>
                      </div>
                       <div className={styles.Districtview}>
          <TableContainer>
            <Table sx={{ minWidth: 500 }}>
              <TableHead>
                <TableRow>
                  <TableCell sx={{ color: 'white' }}>ID</TableCell>
                  <TableCell sx={{ color: 'white' }}>Category</TableCell>
                  <TableCell sx={{ color: 'white' }}>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {categorydata.map((row, index) => (
                  <TableRow key={row._id}>
                    <TableCell sx={{ color: 'white' }}>{index + 1}</TableCell>
                    <TableCell sx={{ color: 'white' }}>{row.categoryName}</TableCell>
                    <TableCell sx={{ color: 'white' }}>
                      <IconButton sx={{ color: "white" }} onClick={() => handleDelete(row._id)}>
                        <DeleteIcon />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
          </div>
        
                      </div>

           
            </div>
  )
}

export default Category
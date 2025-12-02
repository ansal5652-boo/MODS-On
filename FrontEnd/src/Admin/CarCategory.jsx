import React, { useEffect, useState } from 'react'
import styles from "./AdminHome.module.css"
import axios from 'axios'
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import { IconButton, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material'

const CarCategory = () => {
    const [carcategory,setCarcategory]=useState("")
    const [carcategorydata,setCarcategorydata]=useState([])
     
    const handlesubmit =async(e)=>{
        e.preventDefault();

        try{
            const data={carcategoryName:carcategory}
            await axios.post("http://localhost:5000/admin/CarCategory",data)
             setCarcategory("")
            
        }
        catch(err){
            console.log("error in frontend",err);
            
        }
    }
    
    const fetchCarCategory = async ()=>{
        try{
            const res = await axios.get("http://localhost:5000/admin/CarCategory");
            setCarcategorydata(res.data)

        }
        catch(err){
            console.log("error in fetching",err);
            
        }

    }

    useEffect (()=>{
      fetchCarCategory();
    },[]);
     
    const handleDelete = async(ID)=>{
        try{
        const res = await axios.delete(`http://localhost:5000/admin/CarCategory/${ID}`);
          setCarcategorydata(res.data);
        }
        catch(err){
            console.log("error in delete",err);
            
        }
        
    }

    const click =()=>{
        setCarcategory("")
    }
      
  return (
        <div>
        
              <div className={styles.sellertxt}>Car Category</div>
              <div className={styles.mainbox1}>
                      <div>
                        <input type='text' placeholder='Enter Car Category' value={carcategory} onChange={(e)=>setCarcategory(e.target.value)} className={styles.District}/>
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
                  <TableCell sx={{ color: 'white' }}>Car Category</TableCell>
                  <TableCell sx={{ color: 'white' }}>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {carcategorydata.map((row, index) => (
                  <TableRow key={row._id}>
                    <TableCell sx={{ color: 'white' }}>{index + 1}</TableCell>
                    <TableCell sx={{ color: 'white' }}>{row.carcategoryName}</TableCell>
                    <TableCell sx={{ color: 'white' }}>
                      <IconButton sx={{ color: "white" }} onClick={() => handleDelete(row._id)}>
                        <DeleteIcon />
                      </IconButton>
                      {/* <IconButton sx={{ color: "white" }} onClick={() => handleEdit(row._id)}>
                        <EditIcon />
                      </IconButton> */}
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

export default CarCategory
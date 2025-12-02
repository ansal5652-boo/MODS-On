

import React from 'react';
import styles from "./AdminHome.module.css"
import { Button, IconButton, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TextField } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import SendIcon from '@mui/icons-material/Send';
import { useState } from 'react';
import axios from 'axios';
import { useEffect } from 'react';


const Complaint = () => {
  const [reply,setReply] = useState("")
  const [com_data,setCom_data] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const replyRef = React.useRef();



  const handlesubmit = async () => {
  if (!selectedId) {
    alert("Select a complaint to reply");
    return;
  }
  if (!reply) {
    alert("Enter a reply");
    return;
  }

  try {
    const res = await axios.patch(`http://localhost:5000/admin/complaint/${selectedId}`,
      { reply }
    );

    console.log("Updated:", res.data);

    alert("Reply submitted!");

    setReply("");
    setSelectedId(null);
    fetchComplaints();

  } catch (err) {
    console.error("Error updating complaint:", err);
  }
};


  const fetchComplaints = async () => {
  try {
    const res = await axios.get("http://localhost:5000/admin/complaint");
    console.log(res.data.complaints);
    setCom_data(res.data.complaints)
  } catch (err) {
    console.log("Error fetching complaints", err);
  }
};


  useEffect(()=>{
    fetchComplaints();
  },[]);

  const handledelete =  (id) =>{
    try{
      axios.delete(`http://localhost:5000/admin/brand/${id}`)
      .then((res)=>{
        console.log("updated list:", res.data);
        setBranddatas(res.data);
      })
    }
    catch (err){
      console.error("frontend error in deleting brand",err);
    }
  }


  return (
    <div>
        
          <h1 className={styles.sellertxt}>Complaints</h1>
          <div className={styles.mainbox}>

          <div className={styles.input_field}>
           <TextField 
  variant='standard'
  label="Reply"
  InputLabelProps={{ sx:{ color:'white',fontSize:'30px'}}}
  inputProps={{ sx:{ color:'white',fontSize:'30px'}}} 
  onChange={(e)=>setReply(e.target.value)}
  value={reply}
  inputRef={replyRef}
/>          
          </div>

          <div style={{display:"flex",justifyContent:"center",marginTop:"50px",gap:"50px"}}>
            <div className={styles.buttons}>
             <Button variant="outlined" startIcon={<DeleteIcon />}  >Cancel</Button>
            </div>  

            <div  className={styles.button_two}>
              <Button variant="contained" endIcon={<SendIcon />} onClick={handlesubmit} >Submit</Button>
            </div> 
          </div>

          <div  className={styles.sellerview}>
            <TableContainer>
              <Table sx={{ minWidth:500}}>
                <TableHead>
                  <TableRow >
                    <TableCell sx={{ color:'white'}}>SL No</TableCell>
                    <TableCell sx={{ color:'white'}}>Title</TableCell>
                    <TableCell sx={{ color: 'white'}}>Content</TableCell>
                    <TableCell sx={{color: 'white'}}>User Name</TableCell>
                    <TableCell sx={{color: 'white'}}>Action</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                {com_data.map((res, index) => (
                  <TableRow key={res._id}>
                    <TableCell sx={{ color: 'white' }}>{index + 1}</TableCell>
                    <TableCell sx={{ color: 'white' }}> {res.title}</TableCell>
                    <TableCell sx={{ color: 'white' }}> {res.content} </TableCell>
                    <TableCell sx={{ color: 'white' }}> {res.user_id?.UserName} </TableCell>
                    <TableCell 
                     sx={{ color: 'white', cursor: "pointer" }}
                     onClick={() => {
                       setSelectedId(res._id);
                      replyRef.current.focus();
                      }}
                    >
                      Reply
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

export default Complaint
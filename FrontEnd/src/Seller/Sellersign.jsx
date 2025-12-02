import React from 'react'
import styles from "./Sellersign.module.css"
import { useState } from 'react'
import axios from 'axios'

const Sellersign = () => {
  const [name,setName]=useState("")
  const [email,setEmail]=useState("")
  const [password,setPassword]=useState("")
  const [number,setNumber]=useState("")
  const [address,setAddress]=useState("")
  const [proof,setProof]=useState("")

  const handlesubmit = async()=>{
    try{
      const data={
        CompanyName:name,
        CompanyEmail:email,
        Password:password,
        ContactNumber:number,
        CompanyAddress:address,
        companyProof:proof,
      };
      const res= await axios.post("http://localhost:5000/Sellersign",data);
      console.log(res.data)
    }
    catch(err){
        console.error("error".err)
      }
  }
  return (
    <div className={styles.signupmain}>
          <div  className={styles.signupview}>


            <div className={styles.subsign}>
            <div className={styles.subsign1}>
             
                 <input type='text' placeholder='Comapany Name 'className={styles.text} value={name} onChange={(e)=>setName(e.target.value)} /></div>
                   
                   
                   <div ><input type='text' placeholder='Email 'className={styles.text1} value={email} onChange={(e)=> setEmail(e.target.value)} /></div>

                   <div><input type='text_area' placeholder='Address' className={styles.text} value={address} onChange={(e)=> setAddress(e.target.value)}/></div>

                   <div className={styles.subsign2}><input type='text' placeholder='Phone Number 'className={styles.text3} value={number} onChange={(e)=> setNumber(e.target.value)} /></div>

            <div className={styles.subsign1} ><input type='password' placeholder='Create Password 'className={styles.text4} value={password} onChange={(e)=> setPassword(e.target.value)} />
            <input type='password' placeholder='confirm Password 'className={styles.text4}  value={password} onChange={(e)=> setPassword(e.target.value)} /></div>

             <div ><input type='file' className={styles.signin} value={proof} onChange={(e)=> setProof(e.target.value)} /></div>
             <button className={styles.choose}>Add Proof</button>
              <button className={styles.text2} onClick={handlesubmit}>Log In</button>
            
           
            

            </div>

 <div className={styles.font1}>Be A Seller </div>
             <div className={styles.car}></div>
                   
                    
                  </div>
                </div>
  )
}

export default Sellersign
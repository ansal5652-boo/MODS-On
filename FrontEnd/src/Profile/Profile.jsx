import React, { useEffect, useState } from 'react'
import styles from "./Main.module.css"
import { Link, useNavigate } from 'react-router-dom'
import { FormControl, FormControlLabel, Radio, RadioGroup } from '@mui/material'
import axios from 'axios'

const Profile = () => {
  const [foredit,setForedit]=useState(true)
  const [foredit2,setForedit2]=useState(true)
  const [foredit3,setForedit3]=useState(true)
  const [foredit4,setForedit4]=useState(true)
  
 const [userdata,setUserdata] = useState({ });

    const navigate = useNavigate();

    const handleEdit = () =>{
        setForedit((prev) => !prev);
    }
    const handleEdit2 = () => {
        setForedit2((prev) =>!prev);
    }

    const handleEdit3 = () =>{
        setForedit3((prev) => !prev);
    }

const handleEdit4 = () =>{
        setForedit4((prev) => !prev);
    }


  const fetchUser = async () =>{
        try{
            const UserID = sessionStorage.getItem("Uid");

            if(UserID){
                console.log(UserID);
            }
            else {
                console.error("No User Found");
            }

            const res = await axios.get(`http://localhost:5000/User/${UserID}`);
            console.log("Current User:",res.data);
            setUserdata(res.data);
        }
        catch (err){
            console.error("Frontend Error",err);
        }
    }

    useEffect(()=>{
        fetchUser();
    },[]);



    const updateUserName = async () =>{
        try{
            if(!foredit){
                const UserID = sessionStorage.getItem("Uid");
                const res = await axios.patch(`http://localhost:5000/Menu/profile/${UserID}`,{UserName: userdata.UserName.trim()});
                setUserdata(res.data);
                setForedit(true);
                alert("Updation Success");
            }
        }
        catch(err){
            console.error("Frontend error");
        }
    };

    const updateUserEmail =  async () =>{
        try{
            if(!foredit2){
                const UserID = sessionStorage.getItem("Uid");
                const res  =await axios.patch(`http://localhost:5000/Menu/profile/${UserID}`,{UserEmail: userdata.UserEmail.trim()});
                setUserdata(res.data);
                setForedit2(true);
                alert("Updation Success");
            }
        }
        catch(err){
            console.error("Frontend Error");
        }
    };

    const updatePhoneNbr = async () =>{
        try{
            if(!foredit3){
                const UserID = sessionStorage.getItem("Uid");
                const res = await axios.patch(`http://localhost:5000/Menu/profile/${UserID}`, 
                {UserContact: userdata.UserContact.trim() });
                setUserdata(res.data);
                setForedit3(true);
                alert("Updation Success");
            }
        }
        catch(err){
            console.error("FrontEnd Error",err);
        }
    }

    
    const updateUserPassword =  async () =>{
      try{
            if(!foredit4){
                const UserID = sessionStorage.getItem("Uid");
                const res = await axios.patch(`http://localhost:5000/Menu/profile/${UserID}`, 
                {UserPassword: userdata.UserPassword.trim() });
                setUserdata(res.data);
                setForedit4(true);
                alert("Updation Success");
            }
        }
        catch(err){
            console.error("FrontEnd Error",err);
        }
    }



  return (
    <div className={styles.main1}> 

    <div className={styles.head}>Personal Information <Link className={styles.edit} onClick={handleEdit}>Edit</Link></div>


        <div className={styles.namecontainer}>
        <input type='text'
        value={userdata.UserName }
        onChange={(e)=> setUserdata({ ...userdata, UserName : e.target.value})}

         className={styles.username}
          disabled={foredit}
          />
     {!foredit&&( <button className={styles.btn} onClick={updateUserName}>Save</button>)} 
      </div>

  

     <div className={styles.head}>Email Address <Link className={styles.edit}  onClick={handleEdit2}>Edit</Link></div>
     <div>
      <input type='text'
        value={userdata.UserEmail }
        onChange={(e)=> setUserdata({ ...userdata, UserEmail : e.target.value})}
        className={styles.username}
         disabled={foredit2}/>
        {!foredit2&&(<button className={styles.btn} onClick={updateUserEmail}>Save</button>)}
     </div>

      <div className={styles.head}>Mobile Number <Link className={styles.edit} onClick={handleEdit3}>Edit</Link></div>
     <div>
      <input type='text'
       value={userdata.UserContact }
        onChange={(e)=> setUserdata({ ...userdata, UserContact : e.target.value})}
        className={styles.username}
         disabled={foredit3}/>
        {!foredit3&&(<button className={styles.btn} onClick={updatePhoneNbr}>Save</button>)}
     </div>

     <div className={styles.head}>Password <Link className={styles.edit} onClick={handleEdit4}>Edit</Link></div>
     <div>
      <input type='text'
      value={userdata.UserPassword }
       onChange={(e) => setUserdata({...userdata, UserPassword: e.target.value})}
       className={styles.username}
       disabled={foredit4}/>
        {!foredit4&&(<button className={styles.btn} onClick={updateUserPassword}>Save</button>)}
     </div>





      <div className={styles.head}>FAQs</div>

      <div className={styles.faqhead}>What happens when I update my email address (or mobile number)?</div>

      <p className={styles.p}>Your login email id (or mobile number) changes, likewise. You'll receive all your account related communication 
        on your updated email address (or mobile number).</p>

       <div className={styles.faqhead}>When will my Flipkart account be updated with the new email address (or mobile number)?</div>

       <p className={styles.p}>It happens as soon as you confirm the verification code sent to your email (or mobile) and save the changes.</p>

        <div className={styles.faqhead}>What happens to my existing Flipkart account when I update my email address (or mobile number)?</div>

        <p className={styles.p}>Updating your email address (or mobile number) doesn't invalidate your account. Your account remains fully functional. 
          You'll continue seeing your Order history, saved information and personal details.</p>

          <div className={styles.faqhead}>Does my Seller account get affected when I update my email address?</div>

          <p className={styles.p}>Flipkart has a 'single sign-on' policy. Any changes will reflect in your Seller account also.</p>

          
      
      </div>
  )
}

export default Profile
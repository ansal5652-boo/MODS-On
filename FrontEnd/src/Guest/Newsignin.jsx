import React, { useState } from 'react'
import styles from "./Newsignin.module.css"
import { colors, FormControl, FormControlLabel, FormLabel, Radio, RadioGroup } from '@mui/material'
import { DatePicker, LocalizationProvider } from '@mui/x-date-pickers'
import { DemoContainer } from '@mui/x-date-pickers/internals/demo'
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import axios from 'axios';


const Newsignin = () => {
  const [name,setName]=useState("");
  const [number,setNumber]=useState("");
  const [email,setEmail]=useState("");
  const [password,setPassword]=useState("");
  const [gender,setGender]=useState("");
  const [date,setDate]=useState(null);

 const handlesubmit = async () => {
  try {
      const data = {
      UserName: name,
      UserEmail: email,
      UserPassword: password,  
      UserContact: number,
      UserDateofbirth: date ? Number(date.format("DDMMYYYY")) : null,
      UserGender: gender,
    };

    const res = await axios.post("http://localhost:5000/Newsignin", data);
    console.log(res.data);
  } catch (err) {
    console.error("error", err); 
  }
};



  return (
    <div className={styles.signupmain}>
          <div  className={styles.signupview}>


            <div className={styles.subsign}>
            <div className={styles.subsign1}>
                <input type='text' placeholder='Name 'className={styles.text} value={name} onChange={(e)=> setName(e.target.value)} />
                 </div> 
                   
                   
                   <div ><input type='text' placeholder='Email 'className={styles.text1} value={email} onChange={(e)=>setEmail(e.target.value)} /></div>

                   <div ><input type='text' placeholder='Phone Number 'className={styles.text3} value={number} onChange={(e)=> setNumber(e.target.value)}/></div>

            <div className={styles.subsign1} ><input type='password' placeholder='Create Password 'className={styles.text} value={password} onChange={(e)=>setPassword (e.target.value)} />
            <input type='password' placeholder='confirm Password 'className={styles.text} value={password} onChange={(e)=>setPassword (e.target.value)} /></div>
            
<div className={styles.birth} >
            <LocalizationProvider dateAdapter={AdapterDayjs}>
                        <DemoContainer components={['DatePicker']}>
                          <div className={styles.gender}>Date Of birth</div>
                        <DatePicker label="" value={date} onChange={(e)=>setDate(e)} slotProps={{
                            textField: {
                               
                                InputProps: {
                                    sx: {
                                            color: ' rgb(148, 146, 146)',         // Text color
                                            fontSize: '15px',
                                            fontFamily: 'sans-serif',
                                            '& .MuiSvgIcon-root': {
                                           color: ' rgb(148, 146, 146)', 
                                            },
                                        },
                                },
                            }
                        }}
          />
                   </DemoContainer>
                    </LocalizationProvider>
                    </div>

<div className={styles.gender} >
  
            <FormControl>
      <div>Gender</div>
      <RadioGroup value={gender} onChange={(e)=> setGender(e.target.value)}
        row
      >
        <FormControlLabel value="male" control={<Radio />} label="Male"  />
        <FormControlLabel value="female" control={<Radio />} label="Female" />
      </RadioGroup>
    </FormControl>
    </div>
  

            <button className={styles.text2} onClick={handlesubmit}>Log In</button>
            </div>

 <div className={styles.font1}>Sign In </div>
             <div className={styles.car}></div>
                   
                    
                  </div>
                </div>
  )
}

export default Newsignin
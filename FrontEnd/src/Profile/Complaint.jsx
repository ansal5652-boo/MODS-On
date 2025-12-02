import React, { useState, useEffect } from 'react';
import styles from "./Main.module.css"
import { FaBell } from "react-icons/fa";
import { HiMiniBellAlert } from "react-icons/hi2";
import { FaRegPenToSquare } from "react-icons/fa6";
import axios from 'axios';

const Complaint = () => {

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [flip, setFlip] = useState(false);
  const [complaints, setComplaints] = useState([]);
  const [replys,setReplys] = useState([])

  // Fetch complaints + admin replies
  useEffect(() => {
    const user_id = sessionStorage.getItem("Uid");
    axios.get(`http://localhost:5000/complaint/${user_id}`)
      .then(res => setComplaints(res.data))
      .catch(err => console.error(err));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title || !content) {
      alert("Please fill in all fields");
      return;
    }

    try {
      const user_id = sessionStorage.getItem("Uid");
      const data = { title, content, user_id };
      await axios.post("http://localhost:5000/complaint", data);

      alert("Your complaint has been submitted!");

      setTitle("");
      setContent("");

      // refresh complaint list
      const updated = await axios.get(`http://localhost:5000/complaint/${user_id}`);
      setComplaints(updated.data);

    } catch (err) {
      console.error("frontend error", err);
    }
  };

  const fetch_reply = async () =>{

    try{
      const userid = sessionStorage.getItem("Uid");
      const reply = await axios.get(`http://localhost:5000/complaint/${userid}`);
      setReplys(reply.data)

    }
    catch(err){
      console.error("Frontend error",err);
      
    }
  };

  useEffect(()=>{
    fetch_reply();
  },[])

  return (
    <div className={styles.container1}>

      {/* Top Right Bell */}
      <div className={styles.bellIcon} onClick={() => setFlip(!flip)}>
        {
          flip ? <FaRegPenToSquare size={25} /> : <HiMiniBellAlert size={25} />
        }
      </div>

      {/* Flip Card */}
      <div className={`${styles.flipCard} ${flip ? styles.flip : ""}`}>

        {/* FRONT SIDE - Complaint Form */}
        <div className={styles.front}>
          <h1 className={styles.heading}>Submit Your Complaint</h1>

          <p className={styles.subtext}>
            We value your feedback. Please describe your issue below, and our support team will respond soon.
          </p>

          <form className={styles.form} onSubmit={handleSubmit}>
            <label className={styles.label}><p style={{marginTop:"20px"}}>Complaint Title</p></label>
            <input
              type="text"
              className={styles.input}
              placeholder="Enter complaint title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />

            <label className={styles.label}>Complaint Details</label>
            <textarea
              className={styles.textarea}
              placeholder="Describe your issue in detail..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
            />

            <button type="submit" className={styles.submitBtn}>
              Submit Complaint
            </button>
          </form>
        </div>

        {/* BACK SIDE - Complaint List */}
        <div className={styles.back}>
          <h2 className={styles.replyHeading}>Your Complaints & Our Replies</h2>

          {replys.length === 0 ? (
            <p>No complaints yet.</p>
          ) : (
            replys.map((c, i) => (
              <div key={i} className={styles.replyCard}>
                <p><strong>Title :</strong> {c.title}</p>
                <p><strong>Your Complaint :</strong> {c.content}</p>
                <p><strong>Admin :</strong> {c.reply || "Not replied yet"}</p>
              </div>
            ))
          )}
        </div>

      </div>
    </div>
  );
};

export default Complaint;
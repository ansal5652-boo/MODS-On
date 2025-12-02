import styles from "./GuestHome.module.css"
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'
import { useState } from "react";

const Signup = () => {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const navigate = useNavigate()

  const click = async () => {
  if (email === "") {
    const emailInput = document.getElementById("emailID");
    emailInput.setCustomValidity("Field cannot be empty");
    emailInput.reportValidity(); // shows the message
    emailInput.focus();
    return;
  } 
  else {
    document.getElementById("emailID").setCustomValidity(""); // clear message
  }

  if (password === "") {
    const passwordInput = document.getElementById("passwordID");
    passwordInput.setCustomValidity("Field cannot be empty");
    passwordInput.reportValidity();
    passwordInput.focus();
    return;
  } else {
    document.getElementById("passwordID").setCustomValidity("");
  }

    try {
      const data = {
        email: email,
        password: password,
      };

      const res = await axios.post("http://localhost:5000/Signup", data);

      const { id, login } = res.data;

      if (login === "User") {
        sessionStorage.setItem("Uid", id);
        navigate("/User");
      } else if (login === "Seller") {
        sessionStorage.setItem("Sid", id);
        navigate("/Sellerhome");
      } else {
        alert("Invalid email or password");
      }
    } catch (err) {
      if (err.response && err.response.status === 401) {
        alert("Invalid email or password"); // backend invalid case
      } else {
        console.error("Error in login:", err);
        alert("Something went wrong. Please try again.");
      }
    }
  };

  return (
    <div className={styles.signupmain}>
      <div className={styles.signupview}>
        <div className={styles.subsign}>
          <div className={styles.signin}>Log in</div>
          <div>
            <input
              type="text"
              placeholder="Email"
              id="emailID"
              className={styles.text}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div>
            <input
              type="password"
              placeholder="Password"
              id="passwordID"
              className={styles.text}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <button className={styles.text2} onClick={click}>
            Log In
          </button>
          <div className={styles.link}>
            <Link style={{ color: "white" }}>Forget Password</Link>
            <Link to={"/Newsignin"} style={{ color: "white" }}>
              Create An Account
            </Link>
          </div>
        </div>

        <div className={styles.car}></div>
        <div className={styles.font1}>
          Enter the best car spare <br /> parts marketplace in India
        </div>
      </div>
    </div>
  );
};

export default Signup;

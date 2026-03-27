import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { userlogin } from "../JS/userSlice/userSlice";
import { FaFacebookF, FaInstagram, FaTiktok } from 'react-icons/fa';

function Login() {
  const navigate = useNavigate();
  const [login, setlogin] = useState({
    email: "",
    password: "",
  });
  const dispatch = useDispatch();
  return (
    <div className="container-auth" id="fog-overlay">

     <div className="left-side">
     <h1>Experience Your <span style={{backgroundColor:"transparent"}}>True Beauty</span> with Us</h1>
     <p>At Beauty Glow Salon, we offer the finest beauty and hair services with the latest techniques and trends.</p>
     <button id="book">Book Now</button>
    </div>

    <div className="form-box">
      <form onSubmit={(e) => e.preventDefault()} className="form-signin">
      <h2 className="form-signin-heading">Client Login</h2>
      <input
            type="text"
            class="form-control"
            name="username"
            placeholder="Email Address" id="placeholder"
            required=""
            autofocus=""
            onChange={(e) => setlogin({ ...login, email: e.target.value })}
          />
          <input
            type="password"
            class="form-control"
            name="Password" id="placeholder"
            placeholder="Password"
            required=""
            autofocus=""
            onChange={(e) => setlogin({ ...login, password: e.target.value })}
          />
          <button
            style={{marginLeft:"170px"}}  id="book"
            onClick={() => {
              setTimeout(() => {
                dispatch(userlogin(login));
                navigate("/profil");
              }, 1000);
            }}
          >
            login
          </button>
          <h5 style={{marginTop:"30px"}}>
            u already have account <Link to="/register" style={{color:"#e85b7c"}}>Register now</Link>{" "}
          </h5>
           <div 
                  style={{
                  display: 'flex',
                  justifyContent: 'center',
                  gap: '25px',      
                  marginTop: '10px', 
                }}
              >
                <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer" 
                   style={{ color: '#e85b7c ', fontSize: '20px' }}>
                  <FaFacebookF />
                </a>
          
                <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer" 
                   style={{ color: '#e85b7c ', fontSize: '20px' }}>
                  <FaInstagram />
                </a>
          
                <a href="https://www.tiktok.com" target="_blank" rel="noopener noreferrer" 
                   style={{ color: '#e85b7c ', fontSize: '20px'}}>
                  <FaTiktok />
                </a>
              </div>
        </form>
      </div>
    </div>
  );
}

export default Login;

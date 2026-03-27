import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { userRegister } from "../JS/userSlice/userSlice";
import { Link, useNavigate } from "react-router-dom";
import { FaFacebookF, FaInstagram, FaTiktok } from 'react-icons/fa';
function Register() {
  const [register, setregister] = useState({
    name: "",
    lastname: "",
    email: "",
    password: ""
  });
  const navigate = useNavigate();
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
          <h2 className="form-signin-heading">Please Register</h2>
          <input
            type="text"
            class="form-control"
            name="name"
            placeholder="name" id="placeholder"
            required=""
            autofocus=""
            onChange={(e) => setregister({ ...register, name: e.target.value })}
          />
          <input
            type="text"
            class="form-control"
            name="LastName"
            placeholder="lastName" id="placeholder"
            required=""
            autofocus=""
            onChange={(e) =>
              setregister({ ...register, lastname: e.target.value })
            }
          />
          <input
            type="text"
            class="form-control"
            name="username"
            placeholder="Email" id="placeholder"
            required=""
            autofocus=""
            onChange={(e) =>
              setregister({ ...register, email: e.target.value })
            }
          />
          <input
            type="password"
            class="form-control"
            name="Password"
            placeholder="Password" id="placeholder"
            required=""
            autofocus=""
            onChange={(e) =>
              setregister({ ...register, password: e.target.value })
            }
          />

          <button
            style={{marginLeft:"170px"}} id="book"
            onClick={() => {
              dispatch(userRegister(register));
              navigate("/profil");
            }}
          >
            Register
          </button>

          <h5 style={{marginTop:"30px"}}>
            u already have account <Link to="/login" style={{color:"#e85b7c"}}>sign in </Link>{" "}
          </h5>
          <div>
          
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
         style={{ color: '#e85b7c ', fontSize: '20px' }}>
        <FaTiktok />
      </a>
    </div>




</div>
        </form>
      </div>
    </div>
    
   
  );
}

export default Register;

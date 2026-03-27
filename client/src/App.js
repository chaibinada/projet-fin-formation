import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { Routes, Route } from "react-router-dom";
import "./App.css";
import Profil from "./components/Profil";
import Register from "./components/Register";
import { userCurrent } from "./JS/userSlice/userSlice";
import PrivateRoute from "./Routes/PrivateRouter";
import Login from "./components/Login";
import Home from "./components/Home";
import Navbarr from "./components/Navbarr";
import 'bootstrap/dist/css/bootstrap.min.css';
import About from "./components/About";
import Services from "./components/Services";
import Footer from "./components/Footer";
import Dashbord from "./components/Dashbord";
import Contact from "./components/Contact";
import { getbooking } from "./JS/bookingslice";
import Gallery from "./components/Gallery";
import ProductCard from "./components/ProductCard";
import Details from "./components/Details";
import { useSelector } from "react-redux";
import { getproducts } from "./JS/userSlice/productslice";
import { getcommande } from "./JS/commandeSlice";
import { getservice } from "./JS/userSlice/serviceSlice";

function App() {
  const [ping, setping] = useState(false)
  const isAuth = localStorage.getItem("token");
  const dispatch = useDispatch();
  const products = useSelector((state)=>state.product);
  const service = useSelector((state)=>state.service);
  const booking = useSelector((state)=>state.booking);
  useEffect(() => {
    dispatch(userCurrent());
    dispatch(getbooking());
    dispatch(getproducts());
    dispatch(getcommande());
    dispatch(getservice());
  },[ping]);


 
  return (
    <div className="App">
      <div
  style={{
    minHeight: "100vh",
    margin: "40px",          
    padding: "30px",
    background: "rgba(255,255,255,0.35)", 
    backdropFilter: "blur(6px)",    
    borderRadius: "15px",
    
  }}
>
<Navbarr/>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
       <Route path="/profil" element={<Profil  ping={ping} setping={setping}/>} />
       <Route path="/about" element={<About />} />
       <Route path="/services" element={<Services ping={ping} setping={setping}/>} />
       <Route path="/dashbord" element={<Dashbord ping={ping} setping={setping} productlist={products} bookinglist={booking} servicelist={service}/>} />
       <Route path="/contact" element={<Contact/>} />
        <Route path="/gallery" element={<Gallery/>} />
        <Route path="/product" element={<ProductCard/>} />
        <Route path="/gallery/:_id" element={<Details productlist={products} ping={ping} setping={setping}/> } />
       

        

       
       
       
       
      </Routes>
      <Footer/>
    </div>
    </div>
  );
}

export default App;

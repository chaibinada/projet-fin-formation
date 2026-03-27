import { useState } from 'react';
import Form from 'react-bootstrap/Form';
import { useDispatch, useSelector } from 'react-redux';
import {  addbooking } from '../JS/bookingslice';

function Services({ping,setping}) {
  const dispatch=useDispatch();
    const user = useSelector((state) => state.user.user);
  const [newbooking, setnewbooking] = useState({
    clientName: user?.name+" "+user?.lastname,
    clientphone:"",
  service: "",

  date: "",

  time: "",

  status: "pending",

  createdAt:new Date()
  })
  const services = [
    {
    title: " Facial Treatments",
    img: 'https://htmldemo.zcubethemes.com/luxia/img/icon/pv-icon1.png',
    desc: "Deep cleansing and nourishing treatments designed to improve skin health, restore hydration, and enhance natural glow. Suitable for all skin types including sensitive and acne-prone skin."
  },   
  
   {
    title: " Body Massage Therapy",
    img: 'https://htmldemo.zcubethemes.com/luxia/img/icon/pv-icon2.png',
    desc: "Relaxing massage sessions that help relieve stress, reduce muscle tension, and improve blood circulation, leaving your body refreshed and revitalized."
  }, 

   {
    title: " Hair Care Services",
    img: 'https://htmldemo.zcubethemes.com/luxia/img/icon/pv-icon3.png',
    desc: "Professional hair treatments including styling, repairing, and nourishing solutions to keep your hair healthy, shiny, and strong."
  }, 

    {
    title: " Manicure & Pedicure",
    img: 'https://htmldemo.zcubethemes.com/luxia/img/icon/pv-icon2.png',
    desc: "Complete nail care services that include cleaning, shaping, polishing, and cuticle care for beautiful and well-groomed hands and feet."
  }, 
  
     {
    title: "Hair Removal Services",
    img: 'https://htmldemo.zcubethemes.com/luxia/img/icon/pv-icon3.png',
    desc: "Safe and effective hair removal solutions such as waxing or laser treatments for smooth and long-lasting results."
  }, 

     {
    title: "Makeup Services",
    img: 'https://htmldemo.zcubethemes.com/luxia/img/icon/pv-icon1.png',
    desc: "Professional makeup application for all occasions, enhancing your natural beauty with long-lasting and flawless results."
  }, 
      
  ]
  const plans = [
  {
    title: "Regular Member",
    price: 142,
    features: [
      "Facial Treatments",          
       "Basic Skin Care",
       "Product Discounts",
       "Online Booking",
       "Email Support",
       "Monthly Skin Tips"    
    ],
    img: "	https://htmldemo.zcubethemes.com/luxia/img/icon/pr-icon1.png"
  },
  {
    title: "VIP Member",
    price: 229,
    features: [
        "Advanced Facial Care",
        "Aroma Therapy Sessions",
        "Priority Booking",
        "20% Product Discount",
        "Free Skin Analysis",
        "Premium Support"
    ],
    img: "	https://htmldemo.zcubethemes.com/luxia/img/icon/pr-icon2.png"
  },
  {
    title: "Premium Member",
    price: 287,
    features: [
       "Full Spa Access",
       "All Treatments Included",
       "Unlimited Appointments",
       "30% Product Discount",
       "Personal Beauty Expert",
       "VIP Customer Service",
    ],
    img: "	https://htmldemo.zcubethemes.com/luxia/img/icon/pr-icon3.png"
  },
];

  return (
    <div>
      <section className='background'>
            <div class="breadcrumb-title">
            <h2>Services</h2> 
            <div class="breadcrumb-wrap">             
            <ol class="liens">
                <li><a href="/" style={{color:"#555"}}>Home</a></li>
                <span className="separator">|</span>
                <li><a href="/services" style={{color:"#ff8c8c"}}>Services</a></li>
            </ol>
            </div> 
            </div> 
        </section>
        <section className='section22'>
          {services.map((item, index) => (
            <div className='img1' key={index}>
              <img src={item.img} />
              <h3><a href='/'>{item.title}</a></h3>
              <span style={{backgroundColor:"transparent", paddingLeft: "20px", margin: "10px 0"}}><img src='	https://htmldemo.zcubethemes.com/luxia/img/bg/bx-line.png'/></span>
              <p>{item.desc}</p>

            </div>
          ))}
        </section>


        <section className="section33">
          <div>
           <img className="form-bg" src='	https://htmldemo.zcubethemes.com/luxia/img/bg/contact-bg-an-01.png'/>

          </div>
          <div className="container3">

    {/* LEFT - FORM */}
    <div className="form-box">

      <h1>Make Appointment</h1>

      <div className="divider">
        <img src="https://htmldemo.zcubethemes.com/luxia/img/bg/circle_right.png" alt="" />
      </div>

      <form  onsubmit="event.preventDefault()">  
        <div  style={{display:"flex", justifyContent:"space-around", gap:" 25px", marginBottom: "30px", marginTop:"40px"}}>
          <input type="text" value={user?.name} />
          <input type="text" value={user?.lastname}
          />
        </div>

        <div style={{display:"flex", justifyContent:"space-around" , marginBottom: "30px", gap:" 25px"}}>
          <input type="email" value={user?.email}/>
          <input type="text" placeholder="Phone No." onChange={(e)=>setnewbooking({...newbooking, clientphone:e.target.value})} />
        </div>

       <div style={{display:"flex", justifyContent:"space-around" , marginBottom: "30px", gap:" 25px"}}>
         <input type="date"  onChange={(e)=>setnewbooking({...newbooking, date:e.target.value})}  />
         <input type="time"  onChange={(e)=>setnewbooking({...newbooking, time:e.target.value})} />
        </div>

        <select onChange={(e)=>setnewbooking({...newbooking, service:e.target.value})} >
          <option>Sports Massage</option>
          <option>Facial Treatments</option>
          <option>Body Massage Therapy</option>
          <option>Hair Care Services</option>
        </select>

        <button onClick={()=>{dispatch(addbooking(newbooking));setping(!ping);alert("votre reservation est bien envoyée! ")}}>Submit Now</button>
      </form>
    </div>

    {/* RIGHT - TEXT */}
    <div className="content-box">
      <h1>Book Your Appointment<br />For Relaxation</h1>

      <div className="divider">
        <img src="https://htmldemo.zcubethemes.com/luxia/img/bg/circle_right.png" alt="" />
      </div>

      <p style={{marginTop: "40px"}}>
        Experience the perfect blend of relaxation and beauty. Our expert team offers personalized treatments designed to refresh your body, mind, and skin. Let us take care of you in a calm and luxurious environment.
      </p>

      <p>
        From skincare to massage therapy, every service is crafted to enhance your natural glow and well-being. Book your moment of serenity today.
      </p>

      <img
        className="signature"
        src="https://htmldemo.zcubethemes.com/luxia/img/bg/signature.png"
        alt=""
      />

      <img
        className="bg-shape"
        src="https://htmldemo.zcubethemes.com/luxia/img/bg/contact-bg-an-02.png"
        alt=""
      />
    </div>

  </div>
</section>


<section className="pricing-section">
  <div className='pricing-header'> 
    <h1>Our Pricing</h1>
    <span style={{backgroundColor:"transparent"}}><img src='	https://htmldemo.zcubethemes.com/luxia/img/bg/circle_left.png'/></span> 
  </div>
      <div className="pricing-container">
      
        {plans.map((plan, index) => (
     
          <div className="card" key={index}>
            <div className="card-top">
              <img src={plan.img}/>
            </div>
            
            <h2>{plan.title}</h2>
            <hr className='hr'/>
            <ul>
              {plan.features.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>

            <div className="pricee">
              <span style={{backgroundColor:"transparent"}} className="dollar">DT</span>
              {plan.price}
              <span style={{backgroundColor:"transparent"}} className="month"> / Monthly</span>
            </div>

            <button className="btnn">
              <span style={{backgroundColor:"transparent"}}>›</span> Purchase Now
            </button>
          </div>
        ))}
      </div>
    </section>
    </div>
  )
}

export default Services
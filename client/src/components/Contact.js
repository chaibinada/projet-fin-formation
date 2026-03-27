import React from 'react'

function Contact() {
  return (
    <>
  
    <section className='background'>
            <div className="breadcrumb-title">
            <h2>Contact</h2> 
            <div className="breadcrumb-wrap">             
            <ol className="liens">
                <li><a href="/" style={{color:"#555"}}>Home</a></li>
                <span className="separator">|</span>
                <li><a href="/about" style={{color:"#ff8c8c"}}>Contact</a></li>
            </ol>
            </div> 
            </div> 
        </section>

<div className='cc'>
    <div className='c1'>
    <h3 style={{fontSize:'60px', color:'black',  fontFamily: "'Playfair Display', serif", fontWeight:"bold"}}>Catch Us Here</h3>        <img src='https://htmldemo.zcubethemes.com/luxia/img/bg/circle_left.png'/>
    </div>

    <div>
        <div className='d1'>
            <img src='https://htmldemo.zcubethemes.com/luxia/img/icon/cn-icon1.png'/>
            <img src='https://htmldemo.zcubethemes.com/luxia/img/icon/cn-icon2.png'/>
            <img src='https://htmldemo.zcubethemes.com/luxia/img/icon/cn-icon3.png'/>
        </div>
        <div className='d2'>
            <h2>Email Adresse</h2>
            <h2>Phone Number</h2>
            <h2>Office Adresse</h2>
        </div>
        <div className='d3'>
            <p style={{marginLeft: "40px"}}>beautyglow@gmail.com</p>
            <p style={{marginLeft: "-40px"}}>+216 55 888 999</p>
            <p>Gabes Tunisia</p>

        </div>
    </div>
<div className='booking'>
    <div className='booking1'>
    <img src='https://jthemes.net/themes/html/spamagic/files/images/image-13.jpg'/>
    </div> 
    <div className='booking2'>

<div>
    <h4 style={{fontSize:'30px',color:'white'}}>Open Hours :</h4><br/>
    <p style={{fontSize:'15px',color:'white'}}>We are here to take care of your beauty and well-being.Feel free to visit us anytime.</p><br/>
    <ul>
        <li>Mon-Fri : 9:00 AM- 7:00 PM</li>
        <li>Saturday : 9:00 AM- 5:00 PM</li>
        <li>Sunday : Closed</li>
    </ul><br/>
    <button>Book Now</button>

</div>
    </div>
</div>
</div>

    </>
  )
}

export default Contact
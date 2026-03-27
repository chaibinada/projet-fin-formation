 import { FaFacebookF, FaTwitter, FaYoutube, FaBehance } from "react-icons/fa";
 import Carousel from 'react-bootstrap/Carousel';
 

function About() {
const teamMembers = [
  {
    name: "Sarah Johnson",
    role: "Makeup Artist",
    img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSVaODTKwJN2_hSE4pbBPRiBf-1s73Hvb2tmMBcTfjZRA&s",
    social: {
      facebook: "#",
      twitter: "#",
      youtube: "#",
      behance: "#",
    },
  },
  {
    name: "Emma Brown",
    role: "Skincare Specialist",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS6J9_UvlCm0J47g3RPIsDu-QB_M9aDcRtDaQ&s",
    social: {
      facebook: "#",
      twitter: "#",
      youtube: "#",
      behance: "#",
    },
  },
  {
    name: "Lina Martin",
    role: "Nail Artist",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTRb5foqgozZDxEk30up7iNt2oBXHRjznB-XHYnCwntMw&s",
    social: {
      facebook: "#",
      twitter: "#",
      youtube: "#",
      behance: "#",
    },
  },
  {
    name: "Sophie Lee",
    role: "Hair Stylist",
    img: "https://static.vecteezy.com/system/resources/thumbnails/059/920/039/small/stunning-classic-stylized-portrait-of-a-woman-s-face-high-quality-free-png.png",
    social: {
      facebook: "#",
      twitter: "#",
      youtube: "#",
      behance: "#",
    },
  },
];

const blogs = [
  {
    id: 1,
    date: "17 March, 2026",
    title: "5 Tips for Radiant Skin",
    author: "Sarah J.",
    image: "/img1.png",
  },
  {
    id: 2,
    date: "12 March, 2026",
    title: "Benefits of Facial and Body Massage",
    author: "Lily M.",
    image: "/img2.png",
  },
  {
    id: 3,
    date: "10 March, 2026",
    title: "Best Skincare Products 2026",
    author: "Nora M.",
    image: "img3.png",
  },
];

  return (
    <div className="col-xl-12">
        <section className='background'>
            <div className="breadcrumb-title">
            <h2>About Us</h2> 
            <div className="breadcrumb-wrap">             
            <ol className="liens">
                <li><a href="/" style={{color:"#555"}}>Home</a></li>
                <span className="separator">|</span>
                <li><a href="/about" style={{color:"#ff8c8c"}}>About</a></li>
            </ol>
            </div> 
            </div> 
        </section>
<div className='section1'>
      <div className='ysar'>
    <img src='https://htmldemo.zcubethemes.com/luxia/img/features/about_img.png'/>
    </div>
    <div className='imiin'>
    <h3 style={{fontSize:'55px', color:'black'}}>The Essence Of Health & <br/>Vitality In One Place</h3><br/>
    <img style={{marginLeft:'7px', width:'150px'}} src='https://htmldemo.zcubethemes.com/luxia/img/bg/circle_right.png'/><br/>
    <br/><h5 style={{fontSize:'30px', color:'black'}}>We Have <span>25 Years</span> Of Experience</h5><br/>
    <p style={{fontSize:'19px', color:'grey'}}>At Beauty Glow Center, we bring together beauty, wellness, and relaxation in one place.<br/> Our professional 
      treatments are designed to refresh your body, enhance your natural beauty, and restore your inner glow. 
      Step into a peaceful space where care, quality, and elegance come together to help you feel your best</p>
      <ul><br/>
        <li  style={{fontSize:'19px', color:'grey'}}> Experience beauty and wellness in a calm and elegant space</li>
        <li style={{fontSize:'19px', color:'grey'}}> Relax, refresh, and rediscover your inner beauty</li>
        <li style={{fontSize:'19px', color:'grey'}}> Let Beauty Glow Center bring out the best version of you</li>
      </ul>
      <div className='fleche'>
       <h5 style={{fontSize:'17px',color:'#faa292',fontWeight:'bold',cursor:'pointer'}}> <img style={{width:'40px',height:'40px',cursor:'pointer'}} src="https://i.pinimg.com/1200x/09/ec/ae/09ecaef6438f02c3c75f1cdc4dae39da.jpg" />  Learn more</h5>
      </div>
    </div>
    </div>

      <section className="team-section">
      <h2 className="section-title">Our Team Members</h2>
      <p className="section-subtitle">Meet Our Beauty Experts</p>
      <div className="team-grid">
        {teamMembers.map((member, index) => (
          <div className="team-member" key={index}>
            <img src={member.img} alt={member.name} />
            <h4>{member.name}</h4>
            <p>{member.role}</p>
            <div className="social-icons">
              <a href={member.social.facebook}><FaFacebookF /></a>
              <a href={member.social.youtube}><FaYoutube /></a>
              <a href={member.social.twitter}><FaTwitter /></a>
              <a href={member.social.behance}><FaBehance /></a>
            </div>
          </div>
        ))}
      </div>
    </section>  
  
    <section className="achieve">
      <div className="container">

        <div className="left">

          <h1>What We Have Achive In <br /> This Passed Years</h1>
          <img className="s" src="	https://htmldemo.zcubethemes.com/luxia/img/bg/circle_right.png"/>
          <p>
            Experience ultimate relaxation with our signature massage therapies. Let the soothing oils and expert touch melt away stress and tension, leaving your body and mind refreshed.
          </p>

          <p>
            Our treatments are designed to harmonize your senses and promote complete well-being.
          </p>

          <div className="row ab-coutner text-center" id="m">
            <div className="col-lg-6 col-md-6">
             <div className="single-counter" >	
             <div className="counter p-relative">
               <span className="count">4871</span>
               <small>+</small>                                   
            </div>
            <p>Happy Clients</p>                                
            </div>
            </div>
            <div className="col-lg-6 col-md-6" id="i">
             <div className="single-counter mt-30" >	
             <div className="counter p-relative">
               <span className="count">8795</span>
               <small>+</small>                                   
            </div>
            <p>Clients Relaxed</p>
            </div>
            </div>
          </div>

        </div>

        <div className="right">
          <img
            src="	https://htmldemo.zcubethemes.com/luxia/img/bg/client-img01.png"
            alt="massage"
          />
          <img className="flower" src="https://htmldemo.zcubethemes.com/luxia/img/bg/happe-client-bg.png"/>
        </div>

      </div>
    </section>

<section className="testimonial-section">

      <div className="bg-img-left">
        <img src="https://htmldemo.zcubethemes.com/luxia/img/bg/test-an-01.png" alt="" />
      </div>

      <div className="bg-img-right">
        <img src="https://htmldemo.zcubethemes.com/luxia/img/bg/test-an-02.png" alt="" />
      </div>

      <h2>What Our Clients Says</h2>

      <span className="line5">
        <img src="https://htmldemo.zcubethemes.com/luxia/img/bg/circle_left.png" alt="" />
      </span>

      <Carousel indicators={true} controls={false} interval={4000}>

        {/* slide 1 */}
        <Carousel.Item>
          <div className="testimonial-card">

            <img
              className="quote"
              src="https://htmldemo.zcubethemes.com/luxia/img/testimonial/qt-icon.png"
              alt=""
            />

            <p>
              The skincare products I purchased here are incredible! My skin feels nourished and radiant every day. Highly recommend their range of serums and creams.
            </p>

            <img
              className="line"
              src="https://htmldemo.zcubethemes.com/luxia/img/bg/test-line.png"
              alt=""
            />

            <div className="user">
              <img
              src="https://htmldemo.zcubethemes.com/luxia/img/testimonial/testi_avatar.png"
                alt=""
              />
              <div>
                <h6>Ranim Koutni</h6>
                <span>Beauty Blogger</span>
              </div>
            </div>

          </div>
        </Carousel.Item>

        {/* slide 2 */}
        <Carousel.Item>
          <div className="testimonial-card">

            <img
              className="quote"
              src="https://htmldemo.zcubethemes.com/luxia/img/testimonial/qt-icon.png"
              alt=""
            />

            <p>
              The service was exceptional from start to finish. I truly appreciated the meticulous attention to detail and the premium quality of the products used. I will definitely be returning for more luxurious treatments.
            </p>

            <img
              className="line"
              src="https://htmldemo.zcubethemes.com/luxia/img/bg/test-line.png"
              alt=""
            />

            <div className="user">
              <img
                src="https://htmldemo.zcubethemes.com/luxia/img/testimonial/testi_avatar.png"
                alt=""
              />
              <div>
                <h6>Imen Zammel</h6>
                <span>Loyal Client</span>
              </div>
            </div>

          </div>
        </Carousel.Item>

        {/* slide 3 */}
        <Carousel.Item>
          <div className="testimonial-card">

            <img
              className="quote"
              src="https://htmldemo.zcubethemes.com/luxia/img/testimonial/qt-icon.png"
              alt=""
            />

            <p>
              Every visit to this beauty center is an unforgettable experience. The staff creates a welcoming atmosphere, the treatments are perfectly tailored, and I always leave feeling rejuvenated and confident.
            </p>

            <img
              className="line"
              src="https://htmldemo.zcubethemes.com/luxia/img/bg/test-line.png"
              alt=""
            />

            <div className="user">
              <img
                src="https://htmldemo.zcubethemes.com/luxia/img/testimonial/testi_avatar.png"
                alt=""
              />
              <div>
                <h6>Mariem Snoussi</h6>
                <span>Beauty Enthusiast</span>
              </div>
            </div>

          </div>
        </Carousel.Item>

      </Carousel>
    </section>

   <section className="blog-section">
      <div className="container">
        <h2 className="section-title">Latest Blog & News</h2>
        <img className="img" src="https://htmldemo.zcubethemes.com/luxia/img/bg/circle_left.png"/>
        <div className="blog-cards">
          {blogs.map((blog) => (
            <div key={blog.id} className="blog-card">
              <img src={blog.image} alt={blog.title} className="blog-image" />
              <div className="blog-content">
                <p className="blog-date">{blog.date}</p>
                <h3 className="blog-title">{blog.title}</h3>
                <div className="blog-footer">
                  <span className="blog-author">{blog.author}</span>
                  <a href="#" className="read-more">Read More</a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>



  



    </div>

   


  )
}

export default About
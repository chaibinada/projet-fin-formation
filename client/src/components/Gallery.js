import React, { useState } from 'react'
import ProductCard from './ProductCard'
import { useSelector } from 'react-redux'

function Gallery() {
    const products=useSelector((state=>state.product.productlist));
    const [category,setcategory]=useState("all");
    
  return (
    <>
      <section className='background'>
            <div className="breadcrumb-title">
            <h2>Gallery</h2> 
            <div className="breadcrumb-wrap">             
            <ol className="liens">
                <li><a href="/" style={{color:"#555"}}>Home</a></li>
                <span className="separator">|</span>
                <li><a href="/about" style={{color:"#ff8c8c"}}>Gallery</a></li>
            </ol>
            </div> 
            </div> 
        </section>
    <div className='tt'>
        <h1>Beautiful Skin Start Here</h1>
    <img src='https://htmldemo.zcubethemes.com/luxia/img/bg/circle_left.png'/>
        <p>Discover radiant, healthy skin with care tailored just for you. Simple, effective <br/>
        and made to enhance your natural beauty.</p>
    </div>
    <div className='listpro'>
<ul className="categories">
  <li 
    className={category === "all" ? "active" : ""}
    onClick={() => setcategory("all")}
  >
    All Gallery
  </li>

  <li 
    className={category === "facial" ? "active" : ""}
    onClick={() => setcategory("facial")}
  >
    Facial Elegance
  </li>

  <li 
    className={category === "hair" ? "active" : ""}
    onClick={() => setcategory("hair")}
  >
    Hair Elegance
  </li>

  <li 
    className={category === "nail" ? "active" : ""}
    onClick={() => setcategory("nail")}
  >
    Nail Artistry
  </li>

  <li 
    className={category === "harmony" ? "active" : ""}
    onClick={() => setcategory("harmony")}
  >
    Harmony Touch
  </li>
</ul>

<section className='products'>

  {category=="all"?products?.map((el) => (
    <ProductCard el={el}/>
  )) : products?.filter((el)=>el?.category==category).map((el)=><ProductCard el={el}/>)};
</section>
    </div>
    </>
  )
}

export default Gallery
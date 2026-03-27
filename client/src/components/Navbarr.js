import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { useSelector } from 'react-redux';



function Navbarr() {
  const isLoggedIn = true; 
  const user = useSelector((state) => state.user.user);
   const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();
  const handleSearch = () => {
    if (searchQuery.trim() !== '') {
      navigate(`/search?query=${encodeURIComponent(searchQuery)}`);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleSearch();
    }
  };
  return (
   <Navbar expand="lg" 
  className="ms-5 me-auto" 
  style={{
    backgroundColor:"transparent",
    boxShadow: "0px 4px 15px rgba(0,0,0,0.08)",
    padding: "0 10px",
    position: "sticky",
    top: 0,
    zIndex: 1000,
    height:"85px",
    width:"1440px",
    transform: "translateX(-60px)",
    backgroundColor:"white"
  }}
   >
      <Container fluid>
        <Navbar.Brand href="#"style={{fontSize:"30px", color:"#be8e33" , fontWeight:"bold", width:" 15%", marginRight:"140px" }} ><img style={{height:"85px", width:"170px", opacity: "0.999"}} src='/logo.png'/></Navbar.Brand>
        <Navbar.Toggle aria-controls="navbarScroll" />
        <Navbar.Collapse id="navbarScroll" >
          <Nav
            className="me-auto my-2 my-lg-0"
            style={{ maxHeight: '100px', marginBottom:"100px", display:"flex", gap:"40px" }}
            navbarScroll
          >
            <Nav.Link href="#action1"><Link to="/" style={{textDecoration:"none", color:"#333", fontSize:"17px", fontWeight:"bold"}} >Home</Link></Nav.Link>
            {user?.category !== "admin" && (<Nav.Link href="#action2"><Link to="/about" style={{textDecoration:"none", color:"#333", fontSize:"17px", fontWeight:"bold"}}>About Us</Link></Nav.Link>)}
           { user?<Nav.Link href="#action3"><Link to="/services" style={{textDecoration:"none", color:"#333", fontSize:"17px", fontWeight:"bold"}}>Services</Link></Nav.Link>:<Nav.Link href="#action3"><Link to="/login" style={{textDecoration:"none", color:"#333", fontSize:"17px", fontWeight:"bold"}}>Services</Link></Nav.Link>}
          
          { user?<Nav.Link href="#action3"><Link to="/gallery" style={{textDecoration:"none", color:"#333", fontSize:"17px", fontWeight:"bold"}}>Gallery</Link></Nav.Link>:<Nav.Link href="#action3"><Link to="/login" style={{textDecoration:"none", color:"#333", fontSize:"17px", fontWeight:"bold"}}>Gallery</Link></Nav.Link>}

            { user?.category=="admin"?<Nav.Link href="#action2"><Link to="/dashbord" style={{textDecoration:"none", color:"#333",fontFamily:'Font Awesome 5 Pro', fontSize:'17px', fontWeight:'bold'}}>Dashbord</Link></Nav.Link>:null}
            {user?.category !== "admin" && (<Nav.Link href="#action2"><Link to="/contact" style={{textDecoration:"none", color:"#333",fontFamily:'Font Awesome 5 Pro', fontSize:'17px', fontWeight:'bold'}}>Contact</Link></Nav.Link>)}

          </Nav>
          <Form className="d-flex">
            <Form.Control
              type="search"
              placeholder="Search....."  id="placeholder"
              value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={handleKeyDown}
              className="me-2" 
              aria-label="Search"
              style={{margin:"auto", padding:"5px 10px", height:"45px", borderRadius:"5px", fontSize:"14px", verticalAlign:"middle" }}
            />
            {/* <Button id="book-btn" style={{margin:"10px", height:"30px",width:"120px", padding:"5px 15px", verticalAlign:"middle"}}>Search</Button> */}
             {!user ? (
              <Link to="/login">
                <Button id="book" style={{margin:"10px",width:"160px", height:"45px"}}>Login</Button>
              </Link>
              ) : (
              <Link to="/profil">
               <Button id="book" style={{margin:"10px",width:"160px", height:"45px"}}>Profil</Button>
              </Link>
              )}
          </Form>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}

export default Navbarr
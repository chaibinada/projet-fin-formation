import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { logout } from "../JS/userSlice/userSlice";
import { deletebooking } from "../JS/bookingslice";
import { deletecommande } from "../JS/commandeSlice";

function Profil({productlist, ping, setping}) {
  const user = useSelector((state) => state.user.user);
  console.log(user);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const bookings=useSelector((state)=>state.booking.bookinglist);
  const commande=useSelector((state)=>state.commande.commandelist);
  const product= useSelector((state)=>state.product.productlist);
  const clientName=user?.name+" "+user?.lastname;
  return (
    <div style={{backgroundColor:"#ffeae8", width: "1440px", transform: "translateX(-30px)", padding:"50px"}}>
      <div style={{display:"flex", justifyContent:"center"}}>
      <h1 style={{padding:"50px", fontSize:"40px", fontWeight:"bold"}}>hello {user?.name}</h1>

     
</div>





{user?.category !== "admin" && (
  <div>

    <h3 style={{marginTop:"20px", fontSize:"30px", fontWeight:"bold", textAlign:"center", marginBottom:"20px"}}>My Reservations</h3>

    <table>
      <tr style={{paddingLeft:"20px"}}>
        <th id="t">service</th>
        <th id="t">date</th>
        <th id="t">time</th>
        <th id="t">status</th>
        <th id="t">Action</th>
      </tr>

      {bookings
        ?.filter((el) => el.clientName === clientName)
        .map((el) => (
          <tr key={el._id}>
            <td>{el?.service}</td>
            <td>{el?.date}</td>
            <td>{el?.time}</td>
            <td>{el?.status}</td>
            <td>
              <button id="book"
                onClick={() => {
                  dispatch(deletebooking(el?._id));
                  setping(!ping);
                }}
              >
                Delete
              </button>
            </td>
          </tr>
        ))}
    </table>

    <h3  style={{marginTop:"70px", fontSize:"30px", fontWeight:"bold", textAlign:"center", marginBottom:"20px"}}>My Orders</h3>

    <table>
      <tr style={{paddingLeft:"20px"}}>
        <th id="t">Product Image</th>
        <th id="t">Product Name</th>
        <th id="t">Price Total</th>
        <th id="t">Quantité</th>
        <th id="t">status</th>
        <th id="t">Action</th>
        
      </tr>

      {commande
        ?.filter((el) => el.nameuser === clientName)
        .map((el) => (
          <tr key={el._id}>
            <td>
              <img src={el?.imgproduct} alt="" width="50" />
            </td>
            <td>{el?.nameproduct}</td>
            <td>{el?.priceT}</td>
            <td>{el?.quantite}</td>
            <td>{el?.status}</td>
            <td>
              <button id="book"
                onClick={() => {
                  dispatch(deletecommande(el?._id));
                  setping(!ping);
                }}
              >
                Delete
              </button>
            </td>
          </tr>
        ))}
    </table>
    
  </div>
)}

 <div style={{display:"flex", justifyContent:"center"}}>
     <button id="book" style={{marginBottom:"30px", marginTop:"40px", height:"50px"}}
        onClick={() => {
          dispatch(logout());
          navigate("/login");
        }}
      >
        logout
      </button>
</div>









       </div> ); } export default Profil;

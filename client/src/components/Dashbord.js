import React, { useState } from "react";
import { FaBoxOpen, FaUsers, FaChartLine, FaSpa } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend,
  Filler
} from "chart.js";
import { Line } from "react-chartjs-2";

ChartJS.register(
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend,
  Filler
);




 


function AdminDashboard() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const booking=useSelector((state)=>state.booking.bookinglist);
  const service=useSelector((state)=>state.service.servicelist);
  const product= useSelector((state)=>state.product.productlist);
  const cmd= useSelector((state)=>state.commande.commandelist);

  const data = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    datasets: [
      {
        label: "Sales",
        data: [120, 190, 300, 250, 220, 400],
        borderColor: "#ff6f91",
        backgroundColor: "rgba(255,111,145,0.2)",
        tension: 0.4,
        fill: true,
        pointBackgroundColor: "#ff6f91"
      }
    ]
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        display: true
      }
    }
  };


  const [section, setSection] = useState("");
  const [showForm, setShowForm] = useState(false);

  return (
    <div className="admin-dashboard">
     

      {/* Main content */}
      <main className="main-content">
       

        {/* Stats cards */}
        <div className="stats-cards">
          <div className="card">
            <FaBoxOpen className="icon"/>
            <div>
              <h3>120</h3>
              <p>Products</p>
            </div>
          </div>
          <div className="card">
            <FaUsers className="icon"/>
            <div>
              <h3>80</h3>
              <p>Customer</p>
            </div>
          </div>
          <div className="card">
            <FaChartLine className="icon"/>
            <div>
              <h3>50</h3>
              <p>Sales</p>
            </div>
          </div>
          
          <div className="card">
           <FaSpa className="icon" />
           <div>
              <h3>45</h3>
              <p>Services</p>
           </div>
          </div>
        </div>
        

        {/* Graphs / tables */}
        <div className="data-section">
          <div className="graph">
            <h2>Monthly Sales</h2>
            <Line data={data} options={options} />
          </div>
          <div className="recent-orders">
            <h2>Recent Orders</h2>
            <table>
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Customer</th>
                  <th>Quantity</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Avène Ultra Fluid SPF50</td>
                  <td>Hadil Chouchen</td>
                  <td>2</td>
                  <td>Delivered</td>
                </tr>
                <tr>
                  <td>Cleanance Cleansing Gel</td>
                  <td>Imen Zammel</td>
                  <td>1</td>
                  <td>In Progress</td>
                </tr>
                   <tr>
                  <td>SVR Sun Secure Fluide SPF50+</td>
                  <td>Ranim Kotni</td>
                  <td>2</td>
                  <td>Delivered</td>
                </tr>
                 <tr>
                  <td>Avène Hydrance Aqua-Gel</td>
                  <td>Zine Snoussi</td>
                  <td>3</td>
                  <td>In Progress</td>
                </tr>
              </tbody>
            </table>
          </div>

        </div>


        <div className="card" onClick={() => setSection("products")}>
  <h3>Products</h3>
</div>

<div className="card" onClick={() => setSection("services")}>
  <h3>Services</h3>
</div>

<div className="card" onClick={() => setSection("reservations")}>
  <h3>Reservations</h3>
</div>

<div className="card" onClick={() => setSection("orders")}>
  <h3>Orders</h3>
</div>


<div className="dynamic-table">
 <div style={{display:"flex", justifyContent:"space-between", alignItems:"center"}} >
  <h2 style={{textAlign:"center", fontSize:"20px", fontStyle:"italic"}}>
    {section === "products" && "Products"}
    {section === "services" && "Services"}
    {section === "reservations" && "Reservations"}
    {section === "orders" && "Orders"}
  </h2>
</div>

  <table>
    <thead>
      <tr>
        {section === "products" && (
          <>
            <th>Name</th>
            <th>Price</th>
            <th>Category</th>
            <th>Action</th>
            

          </>
        )}

        {section === "services" && (
          <>
            <th>Name</th>
            <th>Price</th>
            <th>Duration</th>
            <th>Action</th>
          </>
        )}

        {section === "reservations" && (
          <>
            <th>Client</th>
            <th>Service</th>
            <th>Date</th>
          </>
        )}

        {section === "orders" && (
          <>
            <th>Product</th>
            <th>Client</th>
            <th>Status</th>
            <th>Action</th>
          </>
        )}
      </tr>
    </thead>

    <tbody>
      {/* PRODUCTS */}
      {section === "products" && (
        <tr>
          <td>Cleanance Cleansing Gel</td>
          <td>45 DT</td>
          <td>cleanser</td>
          
          <td style={{display:"flex", justifyContent:"space-between", width:"100px"}}>
            
            <button id="book" >Edit</button>
            <button id="book">Delete</button>
          </td>
        </tr>
      )}

      {/* SERVICES */}
      {section === "services" && (
        <tr>
          <td>Manicure & Pedicure</td>
          <td>50 DT</td>
          <td>60 min</td>
          <td style={{display:"flex", justifyContent:"space-between", width:"100px"}}>
            <button  id="book">Edit</button>
            <button id="book">Delete</button>
          </td>
        </tr>
      )}

      {/* RESERVATIONS */}
      {section === "reservations" && (
        <tr>
          <td>Hadil Chouchou</td>
          <td>Facial Treatments</td>
          <td>01/04</td>
        </tr>
      )}

      {/* ORDERS */}
      {section === "orders" && (
        <tr>
          <td>Effaclar Purifying Foaming Gel</td>
          <td>Imen</td>
          <td>Pending</td>
          <td style={{display:"flex", justifyContent:"space-between", width:"100px"}}>
            <button  id="book">Confirm</button>
            <button id="book">Cancel</button>
          </td>
        </tr>
      )}
    </tbody>
  </table>
</div>
  













        {/* <div className="card" onClick={() => {
  setModalType("service");
  setShow(true);
}}>
  <h3>Services</h3>
</div>

<div className="card" onClick={() => {
  setModalType("reservation");
  setShow(true);
}}>
  <h3>Reservations</h3>
</div>

<div className="card" onClick={() => {
  setModalType("orders");
  setShow(true);
}}>
  <h3>Orders</h3>
</div>

<div className="card" onClick={() => {
  setModalType("product");
  setShow(true);
}}>
  <h3>Products</h3>
</div> */}



      </main>


     
    




  


   







   
      
    </div>
  );
}

export default AdminDashboard;
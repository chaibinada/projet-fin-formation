import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { addcommande } from '../JS/commandeSlice';
import { useDispatch, useSelector } from 'react-redux';

function Details({ productlist, ping, setping }) {

  const user = useSelector((state) => state.user.user);
  const clientName = user?.name + " " + user?.lastname;

  const [show, setShow] = useState(false);
  const [success, setSuccess] = useState(false);
  const [qte, setqte] = useState(1);

  const { _id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleShow = () => setShow(true);
  const handleClose = () => setShow(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSuccess(true);
    setShow(false);

    setTimeout(() => {
      navigate("/gallery");
    }, 2000);
  };

  // ✅ get product
  const prod = productlist.productlist.find(
    (el) => String(el._id) === String(_id)
  );

  // ✅ dynamic total price
  const priceT = qte * (prod?.price || 0);

  // ✅ handle order
  const handleOrder = () => {
    const commande = {
      nameuser: clientName,
      imgproduct: prod?.img,
      nameproduct: prod?.name,
      quantite: qte,
      priceT: priceT,
      datec: new Date(),
      status: "pending"
    };

    dispatch(addcommande(commande));
    setping(!ping);
    alert("Votre commande est bien enregistrée !");
  };

  return (
    <>
      <div className='details'>
        <div className='tss'>
          <img src={prod?.img} alt={prod?.name} />
        </div>

        <div className='kll'>
          <h1>{prod?.name}</h1>
          <h4>{prod?.description}</h4>

          {/* ✅ FIXED INPUT */}
          Qte
          <input style={{width:"60px", height:"40px", border:"none", backgroundColor:"white", paddingLeft:"25px", marginBottom:"20px", marginLeft:"20px", border:"1px solid pink"}}
            type="number"
            value={qte} 
            min="1"
            onChange={(e) => setqte(Number(e.target.value))}
          />

          <h5>Prix Total: {priceT} TND</h5>

          <button className="btn-order" onClick={handleOrder}>
            Commander
          </button>
        </div>
      </div>

      {/* ✅ SUCCESS MESSAGE */}
      {success && (
        <div className="success-message">
          <div className="success-box">
            <span className="check">✔</span>
            <h2>Commande envoyée !</h2>
            <p>Votre commande a été confirmée avec succès</p>
          </div>
        </div>
      )}

      {/* ✅ MODAL */}
      {show && (
        <div className="mymodal">
          <div>
            <h2>Passer votre commande</h2>

            <form onSubmit={handleSubmit}>
              <input type="text" placeholder="Nom" required />
              <input type="text" placeholder="Adresse" required />
              <input type="text" placeholder="Phone" required />

              <input 
                type="number"
                placeholder="Quantité"
                min="1"
                value={qte}
                onChange={(e) => setqte(Number(e.target.value))}
                required
              />

              <button type="submit" className="btn-order">
                Confirmer
              </button>
            </form>

            <span className="close" onClick={handleClose}>✖</span>
          </div>
        </div>
      )}
    </>
  );
}

export default Details;
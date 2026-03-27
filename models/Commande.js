const mongoose = require ("mongoose");
const schema = mongoose.Schema;

const commandeschema = new schema(
    {
        nameuser : String,
        imgproduct : String,
        nameproduct : String,
        quantite : Number, 
        priceT : Number,
        datec : String,
        status : String
    }
);


const Commande = mongoose.model("Commande", commandeschema);

module.exports = Commande;
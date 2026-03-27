const mongoose = require ("mongoose");
const schema = mongoose.Schema;

const productschema = new schema(
    {
        img : String,
        name : String,
        description : String,
        quantite : Number,
        price : Number,
        category : String,
        brand : String
    }
);


const Product = mongoose.model("Product", productschema);

module.exports = Product;
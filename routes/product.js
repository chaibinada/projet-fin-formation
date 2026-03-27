const express = require ("express");
const Product = require("../models/Product");
const productRouter = express.Router();

//add product

productRouter.post("/add", async(req, res) => {
    try {
        let newproduct = new Product(req.body);
        let result = await newproduct.save();
        res.send({product:result, msg: "product is added"})
    } catch (error) {
        console.log(error)
    }
})
// get product

productRouter.get("/", async(req, res) => {
    try {
        let result = await Product.find();
        res.send({product:result, msg: "all products"})
    } catch (error) {
        console.log(error)
    }
})

// delete products

productRouter.delete("/:id", async(req, res) => {
    try {
        let result = await Product.findByIdAndDelete(req.params.id);
        res.send({msg: "user is deleted"})
    } catch (error) {
        console.log(error)
    }
})

// edit users

productRouter.put("/:id", async(req, res) => {
    try {
        let result = await Product.findByIdAndUpdate(
            {_id : req.params.id},{$set: {...req.body}}
        );
        res.send({ product: result, msg: "product is updated"})
    } catch (error) {
        console.log(error)
    }
})

module.exports = productRouter
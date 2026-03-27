const express = require ("express");
const Commande = require("../models/Commande");
const commandeRouter = express.Router();

//add commande

commandeRouter.post("/add", async(req, res) => {
    try {
        let newcommande = new Commande(req.body);
        let result = await newcommande.save();
        res.send({commande:result, msg: "commande is added"})
    } catch (error) {
        console.log(error)
    }
})
// get commande

commandeRouter.get("/", async(req, res) => {
    try {
        let result = await Commande.find();
        res.send({commande:result, msg: "all commandes"})
    } catch (error) {
        console.log(error)
    }
})

// delete commandes

commandeRouter.delete("/:id", async(req, res) => {
    try {
        let result = await Commande.findByIdAndDelete(req.params.id);
        res.send({msg: "user is deleted"})
    } catch (error) {
        console.log(error)
    }
})

// edit commande

commandeRouter.put("/:id", async(req, res) => {
    try {
        let result = await Commande.findByIdAndUpdate(
            {_id : req.params.id},{$set: {...req.body}}
        );
        res.send({ commande: result, msg: "commande is updated"})
    } catch (error) {
        console.log(error)
    }
})

module.exports = commandeRouter
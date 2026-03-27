const express=require ("express");
const Booking = require("../models/Booking");
const bookingRouter=express.Router();

//add booking
bookingRouter.post("/add",async(req,res)=>{
    try {
        let newbooking=new Booking(req.body);
        let result=await newbooking.save();
        res.send({booking:result, msg:"Your booking has been successfully addes. Thank you for choosing us!"})
    }catch(error){
        console.log(error)
    }
})

//get all bookings
bookingRouter.get("/",async(req,res)=>{
    try {
        let result=await Booking.find();
        res.send({booking:result, msg:"Our beauty services are ready for you. Please choose the one you prefer to continue your booking"})
    }catch(error){
        console.log(error)
    }
})

//find booking by id

bookingRouter.get("/:id",async(req,res)=>{
    try {
        let result=await Booking.findById(req.params.id);
        res.send({booking:result, msg:"Discover the service that match your choice"})
    }catch(error){
        console.log(error)
    }
})



//delete booking
bookingRouter.delete("/:id",async(req,res)=>{
    try {
        let result=await Booking.findByIdAndDelete(req.params.id);
        res.send({ msg:"Your booking has been successfully cancelled."})
    }catch(error){
        console.log(error)
    }
})

//edit booking
bookingRouter.put("/:id",async(req,res)=>{
    try {
        let result=await Booking.findByIdAndUpdate(
            {_id:req.params.id},{$set:{...req.body}});
        res.send({ msg:"Your booking has been successfully updated."})
    }catch(error){
        console.log(error)
    }
})

module.exports=bookingRouter
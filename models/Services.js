const mongoose=require("mongoose");
const schema=mongoose.Schema;
const ServiceSchema=new schema({

name:{
    type:String,
   
},
description:{
    type:String,
   
},
price:{
    type:String,
    
},
duration:{
    type:String,
    
},
category:{
    type:String,
   
    enum: ["face", "hair", "nail", "massage"]
},



});


module.exports=mongoose.model("service",ServiceSchema);
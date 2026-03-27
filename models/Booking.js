const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({

  clientName: {
    type: String,
  
  },
  clientphone:String,

  service: {
    type: String,
  
  },

  date: {
    type: String,

  },

  time: {
    type: String,
   
  },

  status: {
    type: String,
    default: "pending"
  },
  // confirmed_date: {
  //   type: Array,
  // },
  createdAt:String,
});

module.exports = mongoose.model("Booking", bookingSchema);
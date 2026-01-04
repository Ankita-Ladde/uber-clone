const mongoose = require("mongoose");

const rideSchema = new mongoose.Schema({
  rider: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  driver: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },

  pickup: {
    lat: Number,
    lng: Number
  },
  drop: {
    lat: Number,
    lng: Number
  },

  pickupText: String,
  dropText: String,

  distance: Number,
  fare: Number,

  status: {
    type: String,
    enum: ["requested", "accepted", "started", "completed", "rejected"],
    default: "requested"
  },

  startedAt: Date,
  completedAt: Date
}, { timestamps: true });


// const rideSchema = new mongoose.Schema({
//   pickup: Object,
//   drop: Object,
//   pickupText: String,
//   dropText: String,
//   distance: Number,
//   fare: Number,
//   status: {
//     type: String,
//     enum: ["requested", "accepted", "started", "rejected", "completed"],
//     default: "requested",
//   },
//   driverId: {
//     type: mongoose.Schema.Types.ObjectId,
//     ref: "User",
//     default: null,
//   },
// });

module.exports = mongoose.model("Ride", rideSchema);

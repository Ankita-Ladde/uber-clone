const Ride = require("../models/Ride");

// Rider creates ride

exports.createRide = async (req, res) => {
  console.log("REQ.USER 👉", req.user);
  if (!req.user) {
    return res.status(401).json({ message: "Unauthorized" });
  }
  const ride = await Ride.create({
    rider: req.user._id,
    pickup: req.body.pickup,
    drop: req.body.drop,
    pickupText: req.body.pickupText,
    dropText: req.body.dropText,
    distance: req.body.distance,
    fare: req.body.fare,
    // status: "requested"
  });
  res.json(ride);
  // res.status(201).json(ride);
};

// exports.createRide = async (req, res) => {
//   const ride = await Ride.create(req.body);
//   res.json(ride);
// };

// Driver fetches pending rides
exports.getPendingRides = async (req, res) => {
  const rides = await Ride.find({ status: "requested" });
  res.json(rides);
};

// Driver accepts ride
// exports.acceptRide = async (req, res) => {
//   const { rideId, driverId } = req.body;

//   const ride = await Ride.findByIdAndUpdate(
//     rideId,
//     { status: "accepted", driverId },
//     { new: true }
//   );

//   res.json(ride);
// };

exports.acceptRide = async (req, res) => {
  const ride = await Ride.findByIdAndUpdate(
    req.params.id,
    {
      status: "accepted",
      driver: req.user._id
    },
    { new: true }
  );

  res.json(ride);
};


//  ✅ COMPLETE RIDE
// exports.completeRide = async (req, res) => {
//   const { rideId } = req.body;

//   const ride = await Ride.findByIdAndUpdate(
//     rideId,
//     { status: "completed" },
//     { new: true }
//   );

//   res.json(ride);
// };  

exports.completeRide = async (req, res) => {
  const ride = await Ride.findByIdAndUpdate(
    req.params.id,
    {
      status: "completed",
      completedAt: new Date()
    },
    { new: true }
  );

  res.json(ride);
};


// ✅ RIDE HISTORY
exports.getRideHistory = async (req, res) => {
  const rides = await Ride.find({ status: "completed" });
  res.json(rides);
};

exports.getRideById = async (req, res) => {
  const ride = await Ride.findById(req.params.id);
  res.json(ride);
};


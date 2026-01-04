const express = require("express");
const Ride = require("../models/Ride");
const router = express.Router();
const { createRide } = require("../controllers/rideController");
const { protect } = require("../middleware/authMiddleware");


const {
  createRide,
  getPendingRides,
  acceptRide,
  completeRide,
  getRideHistory
} = require("../controllers/rideController");

const { protect } = require("../middleware/authMiddleware");

router.post("/", protect, createRide);   // ✅ FIX
router.get("/pending", protect, getPendingRides);
router.post("/accept", protect, acceptRide);
router.post("/complete", protect, completeRide);
router.get("/history", protect, getRideHistory);

module.exports = router;



const authMiddleware = require("../middleware/authMiddleware");

router.post("/", authMiddleware, createRide);

router.get("/:id", getRideById);


// GET rides (driver)
router.get("/", async (req, res) => {
  const filter = {};
  if (req.query.status) {
    filter.status = req.query.status;
  }

  const rides = await Ride.find(filter);
  res.json(rides);
});

// GET single ride by ID (for rider polling)
router.get("/:id", async (req, res) => {
  try {
    const ride = await Ride.findById(req.params.id);

    if (!ride) {
      return res.status(404).json({ message: "Ride not found" });
    }

    res.json(ride);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// UPDATE ride status (accept / reject)
router.put("/:id", async (req, res) => {
  const { status } = req.body;

  const ride = await Ride.findByIdAndUpdate(
    req.params.id,
    { status },
    { new: true }
  );

  res.json(ride);
});

router.put("/:id", async (req, res) => {
  try {
    const { status } = req.body;

    const ride = await Ride.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    res.json(ride);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// CREATE ride (rider)
router.post("/", async (req, res) => {
  try {
    const ride = new Ride(req.body);
    await ride.save();
    res.status(201).json(ride);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get all rides of a user
router.get("/user/:userId", async (req, res) => {
  try {
    const rides = await Ride.find({ userId: req.params.userId })
      .sort({ createdAt: -1 });
    res.json(rides);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get driver rides
router.get("/driver/:driverId", async (req, res) => {
  try {
    const rides = await Ride.find({ driverId: req.params.driverId })
      .sort({ createdAt: -1 });
    res.json(rides);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// START RIDE
router.put("/:id/start", async (req, res) => {
  const ride = await Ride.findById(req.params.id);

  if (ride.status !== "accepted") {
    return res.status(400).json({ message: "Ride not accepted yet" });
  }

  ride.status = "started";
  await ride.save();

  res.json(ride);
});

// END RIDE
router.put("/:id/complete", async (req, res) => {
  const ride = await Ride.findById(req.params.id);

  if (ride.status !== "started") {
    return res.status(400).json({ message: "Ride not started yet" });
  }

  ride.status = "completed";
  await ride.save();

  res.json(ride);
});

module.exports = router;

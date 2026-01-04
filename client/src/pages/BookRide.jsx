import { useState, useEffect, useContext } from "react";
import Map from "../components/Map";
import axios from "axios";
import { calculateDistance } from "../utils/calculateDistance";
import LocationSearchFree from "../components/LocationSearchFree";
// import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";


export default function BookRide() {
  const [pickup, setPickup] = useState(null);
  const [drop, setDrop] = useState(null);

  const [pickupText, setPickupText] = useState("");
  const [dropText, setDropText] = useState("");

  const [distance, setDistance] = useState(0);
  const [fare, setFare] = useState(0);

  const [rideId, setRideId] = useState(null);
  const [rideStatus, setRideStatus] = useState("");

  const { user } = useContext(AuthContext);
  const token = localStorage.getItem("token");


  const PRICE_PER_KM = 10;

  /* ---------------- DISTANCE + FARE ---------------- */
  useEffect(() => {
    if (pickup && drop) {
      const dist = calculateDistance(pickup, drop);
      setDistance(Number(dist.toFixed(2)));
      setFare(Math.round(dist * PRICE_PER_KM));
    }
  }, [pickup, drop]);

  /* ---------------- RESET ---------------- */
  const resetLocations = () => {
    setPickup(null);
    setDrop(null);
    setPickupText("");
    setDropText("");
    setDistance(0);
    setFare(0);
    setRideId(null);
    setRideStatus("");
  };

  /* ---------------- BOOK RIDE ---------------- */
  const bookRide = async () => {
    try {
      const res = await axios.post("http://localhost:5000/api/rides", {
        pickup,
        drop,
        distance,
        fare,
        pickupText,
        dropText,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

      setRideId(res.data._id);
      setRideStatus("requested");
      // alert("🚕 Ride Requested!");
    } catch (err) {
      console.error(err.response?.data);
      // alert("Ride request failed");
    }
  };

  /* ---------------- POLLING DRIVER RESPONSE ---------------- */
  useEffect(() => {
    if (!rideId) return;

    const interval = setInterval(async () => {
      try {
        const res = await axios.get(
          `http://localhost:5000/api/rides/${rideId}`
        );

        setRideStatus(res.data.status);

        console.log("RIDER RIDE ID:", rideId);


        // stop polling once accepted or rejected
        if (res.data.status !== "requested") {
          clearInterval(interval);
        }
      } catch (err) {
        console.error("POLL ERROR:", err);
        clearInterval(interval);
      }
    }, 3000);

    return () => clearInterval(interval);
  }, [rideId]);


 useEffect(() => {
  setPickup({ lat: 19.8762, lng: 75.3433 }); // Chhatrapati Sambhajinagar
}, []);

  /* ---------------- UI ---------------- */
  return (
    <div style={{ padding: 20 }}>
      <h2>🚕 Book Ride</h2>

      <div style={{ marginBottom: 10 }}>
        <LocationSearchFree
          placeholder="Enter Pickup Location"
          onSelect={(coords, address) => {
            setPickup(coords);
            setPickupText(address);
          }}
        />
      </div>

      <div style={{ marginBottom: 10 }}>
        <LocationSearchFree
          placeholder="Enter Drop Location"
          onSelect={(coords, address) => {
            setDrop(coords);
            setDropText(address);
          }}
        />
      </div>

      <p>
        {!pickup
          ? "Select pickup from input or map"
          : !drop
          ? "Select drop from input or map"
          : "✅ Ride Ready"}
      </p>



      <Map
        pickup={pickup}
        drop={drop}
        setPickup={setPickup}
        setDrop={setDrop}
      />

      {distance > 0 && (
        <div>
          <p>📏 Distance: {distance.toFixed(2)} km</p>
          <p>💰 Fare: ₹{fare}</p>
        </div>
      )}

      {/* 🔔 STATUS NOTIFICATIONS */}
      {rideStatus === "requested" && rideId && (
        <p style={{ color: "orange", fontWeight: "bold" }}>
          ⏳ Waiting for driver response...
        </p>
      )}

      {rideStatus === "accepted" && (
        <p style={{ color: "green", fontWeight: "bold" }}>
          ✅ Ride Confirmed by Driver
        </p>
      )}

      {rideStatus === "rejected" && (
        <p style={{ color: "red", fontWeight: "bold" }}>
          ❌ Ride Rejected by Driver
        </p>
      )}

      <button onClick={resetLocations}>Reset</button>
      <button onClick={bookRide} disabled={!pickup || !drop}>
        Confirm Ride
      </button>
    </div>
  );
}

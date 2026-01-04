import { useEffect, useState, useContext } from "react";
import axios from "axios";
import Map from "../components/Map";
import { AuthContext } from "../context/AuthContext";

export default function DriverDashboard() {
  const { user } = useContext(AuthContext);
  const [rides, setRides] = useState([]);
  const [activeRide, setActiveRide] = useState(null); 

  useEffect(() => {
    fetchRequestedRides();
  }, []);

  const fetchRequestedRides = async () => {
    const res = await axios.get(
      "http://localhost:5000/api/rides?status=requested"
    );
    setRides(res.data);
  };

  const acceptRide = async (ride) => {
    const res = await axios.put(
      `http://localhost:5000/api/rides/${ride._id}`,
      { status: "accepted", driverId: user._id }
    );
    setActiveRide(res.data);
    setRides((prev) => prev.filter((r) => r._id !== ride._id));
  };

  const rejectRide = async (id) => {
    await axios.put(`http://localhost:5000/api/rides/${id}`, {
      status: "rejected",
    });
    setRides((prev) => prev.filter((r) => r._id !== id));
  };

  const startRide = async () => {
    await axios.put(
      `http://localhost:5000/api/rides/${activeRide._id}/start`
    );
    setActiveRide({ ...activeRide, status: "started" });
  };

  const endRide = async () => {
    await axios.put(
      `http://localhost:5000/api/rides/${activeRide._id}/complete`
    );
    setActiveRide(null);
  };

  return (
    <>
    <div style={{ padding: 20 }}>
      <h2>🚗 Driver Dashboard</h2>

      {!activeRide &&
        rides.map((ride) => (
          <div key={ride._id} style={cardStyle}>
            <p>{ride.pickupText} → {ride.dropText}</p>
            <p>₹{ride.fare}</p>
            <button onClick={() => acceptRide(ride)}>Accept</button>
            <button onClick={() => rejectRide(ride._id)}>Reject</button>
          </div>
        ))}

      {activeRide && (
        <>
          <h3>🚕 Active Ride</h3>
          <Map pickup={activeRide.pickup} drop={activeRide.drop} />

          {activeRide.status === "accepted" && (
            <button onClick={startRide}>Start Ride</button>
          )}

          {activeRide.status === "started" && (
            <button onClick={endRide}>End Ride</button>
          )}
        </>
      )}
    </div>
    <div style={{ padding: "20px" }}>

      <h2>🚕 My Rides</h2>

      {rides.length === 0 && <p>No rides yet</p>}

      {rides.map((ride) => (
        <div key={ride._id} style={cardStyle}>
          <p><b>Pickup:</b> {ride.pickupText}</p>
          <p><b>Drop:</b> {ride.dropText}</p>
          <p><b>Fare:</b> ₹{ride.fare}</p>
          <p><b>Status:</b> {ride.status}</p>
        </div>
      ))}
    </div>
    </>
  );
}

const cardStyle = {
  border: "1px solid #ccc",
  padding: "10px",
  marginBottom: "10px",
};

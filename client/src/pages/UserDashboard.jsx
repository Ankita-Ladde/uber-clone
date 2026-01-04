import { useEffect, useState, useContext } from "react";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";

export default function UserDashboard() {
  const { user } = useContext(AuthContext);
  const [rides, setRides] = useState([]);

  useEffect(() => {
    if (!user?._id) return;

    const fetchRides = async () => {
      const res = await axios.get(
        `http://localhost:5000/api/rides/user/${user._id}`
      );
      setRides(res.data);
    };

    fetchRides();
  }, [user]);

  const getUserRides = async (req, res) => {
  const rides = await axios.find({
    rider: req.params.userId,
    status: "completed"
  }).sort({ completedAt: -1 });

  res.json(rides);
};



  return (
    <div style={{ padding: "20px" }}>
      <h2>🚕 My Rides</h2>

      {rides.length === 0 && <p>No rides yet</p>}

      {/* {rides.map((ride) => (
        <div key={ride._id} style={cardStyle}>
          <p><b>Pickup:</b> {ride.pickupText}</p>
          <p><b>Drop:</b> {ride.dropText}</p>
          <p><b>Fare:</b> ₹{ride.fare}</p>
          <p><b>Status:</b> {ride.status}</p>
        </div>
      ))} */}

      {rides.map(ride => (
    <div key={ride._id}>
    <p>From: {ride.pickupText}</p>
    <p>To: {ride.dropText}</p>
    <p>Distance: {ride.distance} km</p>
    <p>Fare: ₹{ride.fare}</p>
    <p>Status: {ride.status}</p>
    <p>Completed: {new Date(ride.completedAt).toLocaleString()}</p>
  </div>
))}
    </div>
  );
}

const cardStyle = {
  border: "1px solid #ddd",
  padding: "10px",
  marginBottom: "10px",
  borderRadius: "8px",
};

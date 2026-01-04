import { useEffect, useState } from "react";
import axios from "axios";

export default function RideHistory() {
  const [rides, setRides] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/rides/history")
      .then((res) => setRides(res.data));
  }, []);

  return (
    <>
      <h2>Ride History</h2>

      {rides.map((ride) => (
        <div key={ride._id} style={{ border: "1px solid gray", margin: 10 }}>
          <p>Distance: {ride.distance} km</p>
          <p>Fare: ₹{ride.fare}</p>
          <p>Status: {ride.status}</p>
        </div>
      ))}
    </>
  );
}

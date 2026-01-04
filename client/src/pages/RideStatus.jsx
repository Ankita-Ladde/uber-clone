import { useEffect, useState } from "react";
import socket from "../socket";

export default function RideStatus() {
  const [status, setStatus] = useState("requested");

  useEffect(() => {
    socket.on("rideStatusUpdated", (ride) => {
      setStatus(ride.status);
    });

    return () => socket.off("rideStatusUpdated");
  }, []);

  return (
    <>
      <h2>Ride Status</h2>
      <h3>Status: {status}</h3>
      {status === "completed" && <p>🎉 Ride completed successfully</p>} 
    </>
  );
}

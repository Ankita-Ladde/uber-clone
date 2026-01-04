import axios from "axios";

export default function Home() {
  const bookRide = async () => {
    await axios.post("http://localhost:5000/api/rides", {
      pickup: "Station",
      drop: "Mall"
    });
  };

  return <button onClick={bookRide}>Book Ride</button>;
}

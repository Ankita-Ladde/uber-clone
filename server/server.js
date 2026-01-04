const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const http = require("http");
const { Server } = require("socket.io");
require("dotenv").config();

const authRoutes = require("./routes/authRoutes");
const rideRoutes = require("./routes/rideRoutes");


const app = express();
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*",
  },
});

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
// app.use("/api/rides", rideRoutes);
app.use("/api/rides", require("./routes/rideRoutes"));


io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  socket.on("rideAccepted", (ride) => {
    io.emit("rideStatusUpdated", ride);
  });

  socket.on("disconnect", () => {
    console.log("User disconnected");
  });
});

mongoose.connect(process.env.MONGO_URI).then(() => {
  server.listen(5000, () =>
    console.log("Server + Socket running on 5000")
  );
});

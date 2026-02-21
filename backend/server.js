import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import http from "http";
import { Server } from "socket.io";

import connectDb from "./config/db.js";
import expertRoutes from "./routes/expert.routes.js";
import bookingRoutes from "./routes/booking.routes.js";
import { errorHandler } from "./middleware/error.middleware.js";

dotenv.config();
connectDb();
const port =  process.env.PORT||5000
const app = express();
const server = http.createServer(app);

const io = new Server(server, {
  cors: { origin: "*" },
});

app.use((req, res, next) => {
  req.io = io;
  next();
});

app.use(cors());
app.use(express.json());

app.use("/experts", expertRoutes);
app.use("/bookings", bookingRoutes);

app.use(errorHandler);

io.on("connection", (socket) => {
  console.log("User Connected:", socket.id);
});

server.listen(port, () =>
  console.log("Server running on port ",port)
);

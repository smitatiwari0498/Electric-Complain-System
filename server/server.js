import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import http from "http";
import { Server } from "socket.io";

import authMiddleware from "./Middleware/jwtMiddleware.js";
import otpRoutes from "./routes/otpRoutes.js";
import complaintRoutes from "./routes/complaintRoutes.js";
import staffRoutes from "./routes/staffRoutes.js";          // ← ADD
import dbPool from "./config/db.js";
import notificationSocket from "./socket/notificationSocket.js";

//Admin
import adminComplaintRoutes from "./routes/adminComplaintRoutes.js";

import settingrouter from "./routes/settingRoutes.js";

dotenv.config();

const app = express();

// ===== MIDDLEWARE =====
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ===== SOCKET.IO SETUP =====
const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: process.env.CLIENT_URL || "*" }
});
app.set("io", io);
notificationSocket(io);

// ===== DATABASE CONNECTION =====
dbPool.connect()
  .then(() => console.log("Database connected"))
  .catch((error) => console.error("DB connection failed:", error.message));

// ===== ROUTES =====
app.use("/otp", otpRoutes);
app.use("/complaints", complaintRoutes);
app.use("/staff", staffRoutes);  
app.use("/admin", adminComplaintRoutes) ;
app.use("/settings",settingrouter)    ;                   // ← ADD

// ===== PROTECTED ROUTE =====
app.get("/user/profile", authMiddleware, (req, res) => {
  res.json({ message: "Protected data", user: req.user });
});

// ===== SERVER START =====
const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`Server running on ${PORT}`);
});
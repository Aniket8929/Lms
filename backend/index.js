import express from "express";
import connectToDB from "./src/config/db.js";
import { configDotenv } from "dotenv";
import authRouter from "./src/router/auth.router.js";
import courseRouter from "./src/router/Course.router.js";
import userRouter from "./src/router/User.router.js";
import enrollmentRouter from "./src/router/Enroll.router.js";
import cookieParser from "cookie-parser";
import dns from "dns";

dns.setServers(["8.8.8.8", "8.8.4.4"]);
configDotenv();

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// API Routes
app.use("/api/v1/auth", authRouter);
app.use("/api/v1/user", userRouter);
app.use("/api/v1/courses", courseRouter);
app.use("/api/v1/enroll", enrollmentRouter);

// Health check endpoint
app.get("/", (req, res) => {
  res.status(200).json({ message: "Server is running successfully" });
});

const PORT = process.env.PORT || 5001;
app.listen(PORT, () => {
  connectToDB();
  console.log(`Server is listening on port ${PORT}`);
});

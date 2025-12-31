import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import connectDB from "./config/db.js";
import aqiRoutes from "./routes/aqi.routes.js";
import historyRoutes from "./routes/history.routes.js";

dotenv.config();

const app = express();

connectDB();

app.use(cors());
app.use(express.json());

app.use("/api/aqi", aqiRoutes);
app.use("/api/history", historyRoutes);

app.get("/", (req, res) => {
  res.send("Backend running 🚀");
});

app.listen(process.env.PORT, () => {
  console.log("Server started on port", process.env.PORT);
});

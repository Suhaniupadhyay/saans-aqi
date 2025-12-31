import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import healthRoutes from "./src/routes/health.routes.js";
import aqiRoutes from "./src/routes/aqi.routes.js";
import saansRoutes from "./src/routes/saans.routes.js";
import aqiHistoryRoutes from "./src/routes/aqiHistory.routes.js";

dotenv.config();

// Initialize Express app
const app = express();

// Global Middlewares
app.use(cors());
app.use(express.json());

// Root Route
app.get("/", (req, res) => {
  res.json({ message: "SAANS backend running (JavaScript)" });
});

// Mount Routes
app.use(healthRoutes);
app.use(aqiRoutes);
app.use(saansRoutes);
app.use(aqiHistoryRoutes);

// Export app for server.js
export default app;

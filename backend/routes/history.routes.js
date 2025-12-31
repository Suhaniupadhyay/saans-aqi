import express from "express";
import { saveAQIHistory, getAQIHistory } from "../controllers/history.controller.js";

const router = express.Router();

// POST: Save AQI history
router.post("/", saveAQIHistory);

// GET: Fetch AQI history by user
router.get("/:userId", getAQIHistory);

export default router;


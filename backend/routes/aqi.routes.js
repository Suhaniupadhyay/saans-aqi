import express from "express";
import { getAQI } from "../controllers/aqi.controller.js";

const router = express.Router();

router.get("/", getAQI);

export default router;

import mongoose from "mongoose";

const aqiHistorySchema = new mongoose.Schema({
  location: String,
  aqi: Number,
  pollutants: Object,
  recordedAt: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.model("AQIHistory", aqiHistorySchema);

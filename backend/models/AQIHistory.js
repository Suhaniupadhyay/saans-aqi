import mongoose from "mongoose";

const AQIHistorySchema = new mongoose.Schema({
  userId: String,
  aqi: Number,
  latitude: Number,
  longitude: Number,
  createdAt: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.model("AQIHistory", AQIHistorySchema);

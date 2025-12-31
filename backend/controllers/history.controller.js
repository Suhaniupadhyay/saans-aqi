import AQIHistory from "../models/AQIHistory.js";

// SAVE AQI DATA (POST)
export const saveAQIHistory = async (req, res) => {
  try {
    const { userId, aqi, lat, lng } = req.body;

    const record = new AQIHistory({
      userId,
      aqi,
      latitude: lat,
      longitude: lng
    });

    await record.save();

    res.json({ message: "AQI history saved" });
  } catch (error) {
    res.status(500).json({ error: "Failed to save AQI history" });
  }
};

// GET AQI HISTORY (GET)
export const getAQIHistory = async (req, res) => {
  try {
    const { userId } = req.params;

    const data = await AQIHistory.find({ userId }).sort({ createdAt: -1 });

    res.json(data);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch AQI history" });
  }
};



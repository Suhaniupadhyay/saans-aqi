import app from "../index.js";
import { connectDB } from "./db/mongo.js";

const PORT = process.env.PORT || 8080;
connectDB();
app.listen(PORT, () => {
  console.log(`SAANS backend running on http://localhost:${PORT}`);
});

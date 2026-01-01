import app from "../index.js";
import { connectDB } from "./db/mongo.js";
import routeRoutes from "./routes/route.routes.js";
const PORT = process.env.PORT || 8080;

connectDB();
app.use(routeRoutes);
app.listen(PORT, () => {
  console.log(`SAANS backend running on http://localhost:${PORT}`);
});

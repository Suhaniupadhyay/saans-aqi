import app from "../index.js";
const PORT = process.env.PORT || 8080;
app.listen(PORT, () => {
  console.log(`SAANS backend running on http://localhost:${PORT}`);
});

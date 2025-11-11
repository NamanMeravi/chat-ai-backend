import dbConnect from "./config/dbConnect.js";
import app from "./server.js";
const PORT = process.env.PORT || 5000;

app.get("/", (req, res) => {
  res.send("✅ Backend redployed successfully!");
});

app.listen(PORT, () => {
    dbConnect();
    console.log(`Server is running on port ${PORT}`);
});
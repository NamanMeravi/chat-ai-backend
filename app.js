import dbConnect from "./config/dbConnect.js";
import app from "./server.js";
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    dbConnect();
    console.log(`Server is running on port ${PORT}`);
});
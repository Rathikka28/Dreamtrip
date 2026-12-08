
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors({
  origin: [
    "http://localhost:5173",
    "https://dreamtrip-three.vercel.app/"
  ]
}));
app.use(express.json());

const tripRoutes = require("./routes/triproutes");

app.use("/api/trips", tripRoutes);

app.get("/", (req, res) => {
    res.send("Welcome to Dream Trip Builder API!");
});

const PORT = process.env.PORT || 5000;

// Connect MongoDB
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB Connected Successfully!");

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    })
    .catch((error) => {
        console.log("MongoDB Connection Error:", error.message);
    });



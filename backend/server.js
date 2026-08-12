const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/authRoutes");
const searchRoutes = require("./routes/searchRoutes");

const app = express();

app.use(cors());
app.use(express.json());

//Home route
app.get("/", (req, res) => {
    res.send("Backend is running!");
});

app.use("/api", authRoutes);
app.use("/api", searchRoutes);

app.listen(3000, () => {
    console.log("App listening on port 3000");
});


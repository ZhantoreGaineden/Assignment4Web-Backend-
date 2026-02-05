const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();

const measurementRoutes = require("./routes/measurementRoutes");

const app = express();

app.use(express.json());
app.use(express.static("public"));

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.error(err));

app.use("/api/measurements", measurementRoutes);

app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});
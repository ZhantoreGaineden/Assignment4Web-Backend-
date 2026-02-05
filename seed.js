const mongoose = require("mongoose");
require("dotenv").config();
const Measurement = require("./models/Measurement");

async function seed() {
  await mongoose.connect(process.env.MONGO_URI);

  await Measurement.deleteMany({});

  const data = [];
  const startDate = new Date("2025-01-01");

  for (let i = 0; i < 10; i++) {
    data.push({
      timestamp: new Date(startDate.getTime() + i * 86400000),
      field1: 20 + Math.random() * 5,
      field2: 40 + Math.random() * 10,
      field3: 300 + Math.random() * 50
    });
  }

  await Measurement.insertMany(data);

  console.log("Database seeded");
  process.exit();
}

seed();
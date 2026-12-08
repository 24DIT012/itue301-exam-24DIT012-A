
require("dotenv").config();

const mongoose = require("mongoose");
const Hub = require("./models/Hub");

const seedHubs = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    // Remove previous sample hubs
    await Hub.deleteMany({});

    // Insert three sample hubs
    await Hub.insertMany([
      {
        name: "Ahmedabad Central Hub",
        address: "Ahmedabad, Gujarat",
        isActive: true,
      },
      {
        name: "Vadodara Delivery Hub",
        address: "Vadodara, Gujarat",
        isActive: true,
      },
      {
        name: "Surat Express Hub",
        address: "Surat, Gujarat",
        isActive: false,
      },
    ]);

    console.log("Three hubs inserted successfully!");
  } catch (error) {
    console.error("Seed Error:", error.message);
  } finally {
    await mongoose.disconnect();
  }
};

seedHubs();

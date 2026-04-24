const mongoose = require("mongoose");
// Import models to ensure they are registered
require("../models/user.model");
require("../models/session.model");
require("../models/otp.model");


const dbConnect = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI, {
      dbName: process.env.DB_NAME || "ChatApplication",
    });

    console.log(`✅ MongoDB Connected to: ${conn.connection.db.databaseName}`);

    // Ensure all models create their collections
    const models = mongoose.modelNames();
    for (const modelName of models) {
      await mongoose.model(modelName).createCollection();
    }
    console.log("📁 All collections initialized");

  } catch (error) {
    console.error("❌ Database connection failed:", error.message);
    process.exit(1);
  }
};


module.exports = dbConnect;

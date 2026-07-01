const mongoose = require("mongoose");

const connectDatabase = async () => {
  try {
    const uri = process.env.MONGO_URI;

    if (!uri) {
      throw new Error("MONGO_URI is not defined");
    }

    await mongoose.connect(uri);

    if (process.env.NODE_ENV !== "test") {
      console.log("MongoDB Connected");
    }
  } catch (error) {
    console.error("Database Connection Failed");
    console.error(error.message);

    throw error; // IMPORTANT: DO NOT process.exit in tests
  }
};

module.exports = connectDatabase;
import mongoose from "mongoose";

/**
 * Connect to MongoDB database
 * Initializes the connection using the MONGO_URL environment variable
 */
const connectToDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    console.log("✓ Connected to MongoDB successfully");
  } catch (error) {
    console.error("✗ Error connecting to MongoDB:", error.message);
    process.exit(1);
  }
};

export default connectToDB;
import mongoose from "mongoose";

const connectDB = async () => {
  const uri = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/travelguide";
  try {
    await mongoose.connect(uri);
    console.log(`MongoDB terhubung: ${mongoose.connection.host}`);
  } catch (err) {
    console.error("Gagal terhubung ke MongoDB:", err.message);
    process.exit(1);
  }
};

export default connectDB;

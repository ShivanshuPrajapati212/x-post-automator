
import mongoose from "mongoose";

const MONGO_URI = process.env.MONGO_URI;

if (!MONGO_URI) {
  throw new Error("MongoDB Uri not found");
}

let cached = global.mongoose;

if (!cached) {
  cached = global.mongoose = { conn: null, promise: null };
}

async function connectDB() {

  if (cached.conn) {
    return cached.conn;
  }

  if (!cached.promise) {
    const opts = {
      bufferCommands: false
    };

    cached.promise = mongoose.connect(MONGO_URI, opts).then((mongoose) => { return mongoose; });
  }
  try {
    cached.conn = await cached.promise;
    console.log("Connect To MongoDB");
    return cached.conn;
  } catch (error) {
    cached.conn = null;
    throw error;
  }

}

export default connectDB;

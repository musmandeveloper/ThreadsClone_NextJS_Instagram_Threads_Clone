// src/lib/db.ts
import mongoose, { Mongoose } from "mongoose";
const MONGODB_URI = process.env.MONGODB_URI as string;
const DB_NAME = process.env.MONGODB_DBNAME as string;




if (!MONGODB_URI || !DB_NAME) {
  throw new Error("❌ Missing MONGODB_URI or MONGODB_DBNAME variable in .env.local file");
}

// 1️⃣ Define a type for the cache object
interface MongooseCache {
  conn: Mongoose | null;
  promise: Promise<Mongoose> | null;
}

// 2️⃣ Extend the Node.js global type to store cached connection
/**
 * Global is used here to maintain a cached connection
 * across hot reloads in development (Next.js feature).
 */
declare global {
  // Allow global var to persist across hot reloads in dev
  var mongooseCache: MongooseCache | undefined;
}

// 3️⃣ Initialize cached object in global scope
const cached: MongooseCache = global.mongooseCache || { conn: null, promise: null };
global.mongooseCache = cached;

// 4️⃣ Connection function
export async function connectDB() {
  if (cached.conn) return cached.conn;

  if (!cached.promise) {
    cached.promise = mongoose
      .connect(MONGODB_URI, {
        dbName: DB_NAME, // Specify the database name        
      })
      .then((mongoose) => {
        console.log(`✅ MongoDB Connected Successfully to DB: ${DB_NAME}`);
        return mongoose;
      });
  }

  cached.conn = await cached.promise;
  return cached.conn;
}

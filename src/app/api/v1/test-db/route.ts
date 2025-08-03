import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
const DB_NAME = process.env.MONGODB_DBNAME as string;

export async function GET() {
  try {
    await connectDB();
    return NextResponse.json({ message: `✅ MongoDB Connected Successfully to DB: ${DB_NAME}` });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ message: `❌ MongoDB Failed to Connect to DB: ${DB_NAME}` }, { status: 500 });
  }
}



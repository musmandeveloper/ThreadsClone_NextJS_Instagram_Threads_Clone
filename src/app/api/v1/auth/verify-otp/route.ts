import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import User from "@/models/User";

export async function POST(req: Request) {
  await connectDB();
  const { email, otp } = await req.json();

  const user = await User.findOne({ email });
  if (!user || user.otp !== otp || !user.otpExpiry || user.otpExpiry < new Date()) {
    return NextResponse.json({ message: "Invalid or expired OTP" }, { status: 400 });
  }

  user.otp = undefined;
  user.otpExpiry = undefined;
  await user.save();

  return NextResponse.json({ message: "OTP verified successfully" });
}

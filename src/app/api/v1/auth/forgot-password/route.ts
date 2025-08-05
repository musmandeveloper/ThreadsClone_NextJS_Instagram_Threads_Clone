import { NextResponse } from "next/server";
import crypto from "crypto";
import { connectDB } from "@/lib/db";
import User from "@/models/User";
import { sendEmail } from "@/emails/sendEmail";

export async function POST(req: Request) {
  await connectDB();
  const { email } = await req.json();

  const user = await User.findOne({ email });
  if (!user) return NextResponse.json({ message: "User not found" }, { status: 404 });

  const resetToken = crypto.randomBytes(32).toString("hex");
  const resetUrl = `${process.env.NEXT_PUBLIC_APP_URL}/reset-password/${resetToken}`;

  user.resetToken = resetToken;
  user.resetTokenExpiry = new Date(Date.now() + 1000 * 60 * 15); // 15 mins
  await user.save();

  await sendEmail(
    email,
    "Reset Your Password",
    `<p>Click <a href="${resetUrl}">here</a> to reset your password. Valid for 15 minutes.</p>`
  );

  return NextResponse.json({ message: "Reset link sent to your email." });
}

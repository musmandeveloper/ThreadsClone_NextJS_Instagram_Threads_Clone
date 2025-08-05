import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import UserModel from "@/models/User";
import { hashPassword } from "@/helpers/bcrypt";
import { signAccessToken, signRefreshToken } from "@/helpers/jwt";




// POST /api/v1/auth/register
export async function POST(req: Request) {
  try {
    // 1️⃣ Connect to DB
    await connectDB();

    // 2️⃣ Parse Request Body
    const { name, email, password } = await req.json();

    if (!name || !email || !password) {
      return NextResponse.json({ message: "All fields are required" }, { status: 400 });
    }

    // 3️⃣ Check if User Already Exists
    const existingUser = await UserModel.findOne({ email });
    if (existingUser) {
      return NextResponse.json({ message: "User already exists" }, { status: 400 });
    }

    // 4️⃣ Hash Password
    const hashedPassword = await hashPassword(password);

    // 5️⃣ Create User
    const user = await UserModel.create({ name, email, password: hashedPassword });

    // 6️⃣ Generate JWT Tokens
    const accessToken = signAccessToken(user._id.toString());
    const refreshToken = signRefreshToken(user._id.toString());

    // 7️⃣ Prepare Response with HTTP-only cookies
    const response = NextResponse.json({ 
      message: "Registration successful", 
      user: { id: user._id, name: user.name, email: user.email } 
    });

    response.cookies.set("access_token", accessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 15 * 60, // 15 minutes
      path: "/",
    });

    response.cookies.set("refresh_token", refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 30 * 24 * 60 * 60, // 30 days
      path: "/",
    });

    return response;
  } catch (error) {
    console.error("Register error:", error);
    return NextResponse.json({ message: "Server error" }, { status: 500 });
  }
}




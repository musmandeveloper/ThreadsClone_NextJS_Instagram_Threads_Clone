import { NextResponse } from "next/server";
import { verifyToken, signAccessToken } from "@/lib/login";

// Optional: type for decoded refresh token
interface RefreshTokenPayload {
  id: string;
}

export async function GET(req: Request) {
  try {
    // ✅ Get refresh token from cookies
    const cookieHeader = req.headers.get("cookie") || "";
    const refreshToken = cookieHeader
      .split("; ")
      .find((row) => row.startsWith("refresh_token="))
      ?.split("=")[1];

    if (!refreshToken) {
      return NextResponse.json({ message: "No refresh token found" }, { status: 401 });
    }

    // ✅ Verify refresh token
    const decoded = verifyToken<RefreshTokenPayload>(
      refreshToken,
      process.env.JWT_REFRESH_SECRET_KEY!
    );

    if (!decoded) {
      return NextResponse.json({ message: "Invalid refresh token" }, { status: 403 });
    }

    // ✅ Generate new short-lived access token
    const newAccessToken = signAccessToken(decoded.id);

    // ✅ Set new access token cookie
    const response = NextResponse.json({ message: "Access token refreshed" });
    response.cookies.set("access_token", newAccessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 15 * 60, // 15 min
      path: "/",
    });

    return response;
  } catch (error) {
    console.error("Refresh token error:", error);
    return NextResponse.json({ message: "Server error" }, { status: 500 });
  }
}



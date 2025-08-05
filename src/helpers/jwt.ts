// helpers/jwt.ts
import jwt, { Secret, SignOptions } from "jsonwebtoken";

const JWT_SECRET_KEY: Secret = process.env.JWT_SECRET_KEY ?? "";
const JWT_REFRESH_TOKEN: Secret = process.env.JWT_REFRESH_TOKEN ?? "";

if (!JWT_SECRET_KEY || !JWT_REFRESH_TOKEN) {
  throw new Error("❌ JWT secrets are missing in .env.local");
}

// Generate access token (short-lived)
export function signAccessToken(userId: string, expiresIn: string | number = "15m") {
  const payload = { id: userId };
  return jwt.sign(payload, JWT_SECRET_KEY, { expiresIn });
}

// Generate refresh token (long-lived)
export function signRefreshToken(userId: string, expiresIn: string | number = "30d") {
  const payload = { id: userId };
  return jwt.sign(payload, JWT_REFRESH_TOKEN, { expiresIn });
}

// Verify token
export function verifyToken<T>(token: string, secret: Secret = JWT_SECRET_KEY): T | null {
  try {
    return jwt.verify(token, secret) as T;
  } catch {
    return null;
  }
}

// Decode token (without verification)
export function decodeToken<T>(token: string): T | null {
  return jwt.decode(token) as T | null;
}



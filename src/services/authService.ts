// services/authService.ts
import api from "./api";




export interface RegisterData {
  name: string;
  email: string;
  password: string;
}

export interface LoginData {
  email: string;
  password: string;
}

// ✅ Register user
export async function registerUser(data: RegisterData) {
  const res = await api.post("/auth/register", data);
  return res.data;
}

// ✅ Login user
export async function loginUser(data: LoginData) {
  const res = await api.post("/auth/login", data);
  return res.data;
}

// ✅ Logout user
export async function logoutUser() {
  const res = await api.post("/auth/logout");
  return res.data;
}



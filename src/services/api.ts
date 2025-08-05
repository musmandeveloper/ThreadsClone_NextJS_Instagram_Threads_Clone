// services/api.ts
import axios from "axios";

const api = axios.create({
  baseURL: "/api/v1", // All calls will prefix with /api
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true, // ✅ Important for cookies (JWT)
});

export default api;



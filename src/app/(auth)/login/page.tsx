"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import toast, { Toaster } from "react-hot-toast";
import { useRouter } from "next/navigation";
import { loginUser } from "@/services/authService";
const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});
type LoginFormInputs = z.infer<typeof loginSchema>;




export default function LoginPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<LoginFormInputs>({
    resolver: zodResolver(loginSchema),
  });

  // ✅ Submit handler using service
  const onSubmit = async (data: LoginFormInputs) => {
    setLoading(true);
    try {
      const result = await loginUser(data); // ✅ Call service
      toast.success(result.message || "Login successful!");
      reset(); // Clear form
      setTimeout(() => router.push("/dashboard"), 1500);
    } catch (error: unknown) {
      if (error instanceof Error) {
        toast.error(error.message);
      } else {
        toast.error("Something went wrong");
      }
    } finally {
      setLoading(false);
    }
  };



  return (
    <div className="w-full h-auto flex min-h-screen items-center justify-center bg-white relative">
      <Toaster position="top-right" />
      <div className="flex flex-col justify-start items-between">
        {/* Full Background Image */}
        <div className="w-full h-auto top-[-250px] z-0 absolute inset-0 overflow-hidden">
          <img
            src="/assets/images/auth_pages_bg.avif"
            alt="Background"
            className="w-full h-[500px] top-[0px] object-cover object-top"
          />
          {/* Optional overlay to darken image */}
          <div className="w-full h-auto absolute top-[0px] object-cover object-top inset-0 bg-black/30" />
        </div>
        {/* Page Main Content */}        
        <div className="w-full max-w-md h-auto p-8 z-1 bg-white rounded-xl flex flex-col justify-center items-center gap-3">
          <h1 className="text-md font-bold text-black-200 text-center">
            Log in with your Instagram account
          </h1>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
            {/* Email */}
            <div>
              <input
                type="email"
                placeholder="Username, phone or email"
                {...register("email")}
                className="w-full min-w-[350px] rounded-lg border p-3 bg-[#f5f5f5] text-gray-700 focus:ring focus:ring-blue-300"
              />
              {errors.email && (
                <p className="text-sm text-red-500">{errors.email.message}</p>
              )}
            </div>

            {/* Password */}
            <div>
              <input
                type="password"
                placeholder="Password"
                {...register("password")}
                className="w-full min-w-[350px] rounded-lg border p-3 bg-[#f5f5f5] text-black-200 focus:ring focus:ring-blue-300"
              />
              {errors.password && (
                <p className="text-sm text-red-500">{errors.password.message}</p>
              )}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-black py-3 font-semibold text-white hover:bg-black-700 hover:pointer disabled:bg-black/50"
            >
              {loading ? "Logging in..." : "Log in"}
            </button>

            {/* Extra Links */}
            <div className="mt-4 flex justify-between text-sm text-blue-600">
              <a href="/forgot-password" className="hover:underline">
                Forgot Password?
              </a>
              <a href="/register" className="hover:underline">
                Create Account
              </a>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}



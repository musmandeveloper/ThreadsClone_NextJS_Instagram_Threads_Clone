"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function DashboardPage() {
  const router = useRouter();

  // ✅ Optional: Check if the user is logged in via cookies or localStorage
  useEffect(() => {
    const isLoggedIn = true; // Replace with real auth check (cookies/JWT)
    if (!isLoggedIn) router.push("/login");
  }, [router]);

  const handleLogout = () => {
    // Remove tokens from cookies/localStorage if used
    document.cookie = "access_token=; Max-Age=0; path=/;";
    document.cookie = "refresh_token=; Max-Age=0; path=/;";
    router.push("/login");
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-100 p-8">
      <div className="w-full max-w-2xl rounded-xl bg-white p-8 shadow-md text-center">
        <h1 className="mb-4 text-3xl font-bold text-gray-800">
          Welcome to Your Dashboard! 🎉
        </h1>
        <p className="text-gray-600 mb-8">
          You are now logged in. Here you can manage your account or navigate to other sections.
        </p>
        <button
          onClick={handleLogout}
          className="rounded-lg bg-red-600 px-6 py-2 text-white font-semibold hover:bg-red-700"
        >
          Logout
        </button>
      </div>
    </div>
  );
}



"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import Link from "next/link";

export default function Home() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (username && password) {
      if (rememberMe) {
        localStorage.setItem("rememberedUser", username);
      }
      router.push(`/dashboard?name=${username}`);
    } else {
      alert("Please enter both username and password");
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-blue-100">
      {/* Main content */}
      <main className="flex flex-1 flex-col items-center justify-center px-4">
        {/* Company Logo */}
        <div className="mb-6 text-center">
          <img
            src="/image/Evercare1.png"
            alt="Evercare Logo"
            className="w-48 mx-auto"
          />
          <span className="text-blue-700 text-sm block mt-2">
            © {new Date().getFullYear()} Evercare Hospital Lekki. Staff Dashboard.
          </span>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-white p-8 rounded-xl shadow-md w-full max-w-md"
        >
          <h1 className="text-2xl font-bold mb-6 text-center text-blue-700">
            Staff Login
          </h1>

          {/* Username */}
          <div className="mb-4">
            <label className="block text-sm font-medium mb-1">Username</label>
            <input
              type="text"
              placeholder="Enter your username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full border border-gray-300 p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Password */}
          <div className="mb-4">
            <label className="block text-sm font-medium mb-1">Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border border-gray-300 p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Remember Me + Forgot Password on same line */}
          <div className="flex items-center justify-between mb-4">
            <label className="flex items-center text-sm text-gray-700">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="mr-2"
              />
              Remember me
            </label>

            <Link
              href="/forgot-password"
              className="text-sm text-blue-600 hover:underline"
            >
              Forgot Password?
            </Link>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
          >
            Sign In
          </button>
        </form>
      </main>

     
    </div>
  );
}

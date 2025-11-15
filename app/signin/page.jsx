"use client";
import Link from "next/link";
import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-900 via-emerald-800 to-teal-900 flex items-center justify-center px-4">
      <div className="absolute top-0 left-0 w-40 h-40 bg-emerald-500/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-60 h-60 bg-teal-400/20 rounded-full blur-3xl"></div>

      <div className="relative z-10 w-full max-w-md bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl shadow-2xl p-8">
        
        {/* Logo */}
        <div className="text-center mb-6">
          <img src="/logo.png" className="w-16 mx-auto mb-2" />
          <h2 className="text-2xl font-bold text-white">Login</h2>
          <p className="text-emerald-200 text-sm">Welcome back to the Masjid portal</p>
        </div>

        {/* Email */}
        <div className="mb-4">
          <label className="text-white font-medium text-sm">Email</label>
          <input
            type="email"
            className="w-full mt-1 p-3 rounded-lg bg-white/20 text-white placeholder-emerald-200 border border-white/10 focus:outline-none focus:border-emerald-400"
            placeholder="Enter your email"
          />
        </div>

        {/* Password */}
        <div className="mb-4">
          <label className="text-white font-medium text-sm">Password</label>
          <div className="relative mt-1">
            <input
              type={showPassword ? "text" : "password"}
              className="w-full p-3 rounded-lg bg-white/20 text-white placeholder-emerald-200 border border-white/10 focus:outline-none focus:border-emerald-400"
              placeholder="Enter your password"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-3 text-white/70"
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>
        </div>

        {/* Login Button */}
        <button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3 rounded-lg transition">
          Sign In
        </button>

        {/* Footer */}
        <p className="text-center text-emerald-200 mt-4 text-sm">
          Don’t have an account?{" "}
          <Link href="/signup" className="text-white font-semibold hover:underline">
            Sign Up
          </Link>
        </p>
      </div>
    </div>
  );
}

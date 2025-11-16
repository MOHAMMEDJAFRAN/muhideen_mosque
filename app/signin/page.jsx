"use client";
import Link from "next/link";
import { useState } from "react";
import { Eye, EyeOff, Mail, Lock, Star, Users } from "lucide-react";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSocialLogin = (provider) => {
    setIsLoading(true);
    console.log(`Logging in with ${provider}`);
    setTimeout(() => setIsLoading(false), 1000);
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Side - Mosque Background */}
      <div className="hidden lg:flex lg:w-1/2 bg-cover bg-center bg-no-repeat" 
           style={{ backgroundImage: "url('/sign-bg.png')" }}>
        {/* Overlay for better text readability */}
        <div className="w-full bg-emerald-900/70 flex items-center justify-center p-12">
          <div className="text-white max-w-md">
            <div className="flex items-center gap-3 mb-6">
              {/* <div className="w-18 h-18 bg-white/20 rounded-xl flex items-center justify-center">
                
                <img 
                  src="/logo.png" 
                  alt="Kair Jummah Mosque Logo" 
                  className="w-8 h-8 object-contain"
                />
              </div> */}
              {/* <h1 className="text-3xl font-bold">Sainthamaruthu Grand Mosque</h1> */}
            </div>
            <h2 className="text-4xl font-bold mb-6">Welcome to Our Spiritual Community</h2>
            <p className="text-lg text-emerald-100 mb-8">
              Join our growing community of faithful members. Access prayer times, events, 
              educational resources, and connect with fellow believers.
            </p>
            
            {/* Community Stats */}
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-emerald-500/30 rounded-lg flex items-center justify-center">
                  <Users className="w-5 h-5 text-emerald-300" />
                </div>
                <div>
                  <p className="text-2xl font-semibold">2,000+</p>
                  <p className="text-emerald-200 text-sm">Community Members</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-emerald-500/30 rounded-lg flex items-center justify-center">
                  <Star className="w-5 h-5 text-emerald-300" />
                </div>
                <div>
                  <p className="text-2xl font-semibold">15+ Years</p>
                  <p className="text-emerald-200 text-sm">Serving the Community</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center px-4 sm:px-6 lg:px-8 py-8 bg-gradient-to-br from-emerald-100 to-green-100">
        <div className="w-full max-w-md">
          {/* Header */}
          <div className="text-center mb-3">
            <div className="w-30 h-30 bg-gradient-to-r rounded-full flex items-center justify-center mx-auto mb-[-10]">
              {/* Replace with your logo */}
              <img 
                src="/logo.png" 
                alt="Kair Jummah Mosque Logo" 
                className="w-30 h-30 object-contain"
              />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Welcome Back</h2>
            <p className="text-gray-600">Hey welcome back, access your account.</p>
          </div>

          {/* Social Login Button */}
          <button
            onClick={() => handleSocialLogin("google")}
            disabled={isLoading}
            className="w-full flex items-center justify-center gap-3 bg-white border border-emerald-200 text-gray-700 font-medium py-2.5 px-4 rounded-full transition-all duration-200 hover:bg-emerald-50 hover:border-emerald-300 disabled:opacity-50 mb-6 shadow-sm"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            Continue with Google
          </button>

          {/* Divider */}
          <div className="relative mb-3">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-emerald-200"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-gradient-to-br from-emerald-100 to-green-100 text-gray-500">Or sign in with email</span>
            </div>
          </div>

          {/* Login Form */}
          <form className="space-y-6">
            {/* Email Input */}
            <div>
              {/* <label className="block text-sm font-medium text-gray-700 mb-2">
                Email
              </label> */}
              <div className="relative">
                <Mail className="absolute left-5 top-1/2 transform -translate-y-1/2 text-emerald-400 w-4 h-4" />
                <input
                  type="email"
                  className="w-full pl-12 text-gray-500 text-sm pr-4 py-3 border border-emerald-200 rounded-full focus:outline-none focus:ring-0 focus:ring-emerald-500 focus:border-emerald-500 transition-all duration-200 bg-white"
                  placeholder="Enter your email"
                  required
                />
              </div>
            </div>

            {/* Password Input */}
            <div>
              {/* <label className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label> */}
              <div className="relative">
                <Lock className="absolute left-5 top-1/2 transform -translate-y-1/2 text-emerald-400 w-4 h-4" />
                <input
                  type={showPassword ? "text" : "password"}
                  className="w-full pl-12 text-gray-500 text-sm pr-12 py-3 border border-emerald-200 rounded-full focus:outline-none focus:ring-0 focus:ring-emerald-500 focus:border-emerald-500 transition-all duration-200 bg-white"
                  placeholder="Enter your password"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-emerald-400 hover:text-emerald-600 transition-colors duration-200"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {/* Remember Me & Forgot Password */}
            <div className="flex items-center ml-4 justify-between">
              <label className="flex items-center text-gray-700 text-sm">
                <input 
                  type="checkbox" 
                  className="rounded border-emerald-300 text-emerald-600 focus:ring-emerald-500" 
                />
                <span className="ml-2">Remember me</span>
              </label>
              <Link 
                href="/forgot-password" 
                className="text-sm text-emerald-600 hover:text-emerald-500 font-extralight transition-colors duration-200"
              >
                Forgot password?
              </Link>
            </div>

            {/* Login Button */}
            <button 
              type="submit"
              className="w-full bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-700 hover:to-green-700 text-white font-semibold py-3.5 rounded-full transition-all duration-200 hover:scale-[1.02] active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-emerald-500/25"
              disabled={isLoading}
            >
              {isLoading ? (
                <div className="flex items-center justify-center">
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2"></div>
                  Signing in...
                </div>
              ) : (
                "Sign in"
              )}
            </button>
          </form>

          {/* Sign up Link */}
          <div className="text-center mt-6">
            <p className="text-gray-600">
              Already have an account ?{" "}
              <Link 
                href="/signup" 
                className="text-emerald-600 hover:text-emerald-500 font-light transition-colors duration-200"
              >
                Create an account
              </Link>
            </p>
          </div>

          {/* Additional Info */}
          <div className="text-center mt-2 pt-6 border-t border-emerald-200">
            <p className="text-xs text-gray-500">
              By signing in, you agree to our{" "}
              <Link href="/terms" className="text-emerald-600 hover:text-emerald-500">
                Terms of Service
              </Link>{" "}
              and{" "}
              <Link href="/privacy" className="text-emerald-600 hover:text-emerald-500">
                Privacy Policy
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
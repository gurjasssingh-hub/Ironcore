import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  CheckCircle2,
} from "lucide-react";

export default function Signup() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:50px_50px]" />

      <div className="absolute top-0 left-10 w-72 h-72 bg-red-500/20 blur-[120px] rounded-full animate-pulse" />
      <div className="absolute bottom-0 right-10 w-96 h-96 bg-red-600/10 blur-[150px] rounded-full animate-pulse" />

      {/* Navbar */}
      <nav className="relative z-20 flex justify-between items-center px-8 py-6">
        <h1 className="text-2xl font-black tracking-wide">
          Iron<span className="text-red-500">Core</span>
        </h1>
      
      
        <Link
  to="/"
  className="text-gray-300 hover:text-red-500 transition"
>
  ← Back to Home
</Link>
      </nav>

      <div className="relative z-20 max-w-7xl mx-auto px-6 py-10 flex flex-col lg:flex-row items-center gap-16">
        {/* Left */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex-1"
        >
          <p className="uppercase tracking-[5px] text-red-500 font-semibold mb-4">
            AI FITNESS PLATFORM
          </p>

          <h2 className="text-5xl lg:text-6xl font-black leading-tight">
            Build Your <br />
            <span className="text-red-500">Strongest Self.</span>
          </h2>

          <p className="text-gray-400 mt-6 text-lg leading-8 max-w-lg">
            Join thousands of athletes transforming their fitness with
            AI-powered workouts, nutrition planning and intelligent progress
            tracking.
          </p>

          <div className="space-y-5 mt-10">
            {[
              "AI Workout Plans",
              "Personalized Nutrition",
              "Progress Tracking",
              "24/7 AI Coach",
            ].map((item) => (
              <div
                key={item}
                className="flex items-center gap-4 text-lg font-medium"
              >
                <div className="w-9 h-9 rounded-full bg-red-500 flex items-center justify-center">
                  <CheckCircle2 size={18} />
                </div>
                {item}
              </div>
            ))}
          </div>

          <div className="mt-10 text-gray-500 font-semibold">
            Trusted by{" "}
            <span className="text-white text-xl">25,000+</span> Athletes
          </div>
        </motion.div>

        {/* Signup Card */}
        <motion.div
          initial={{ opacity: 0, y: 70 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="w-full max-w-md"
        >
          <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-2xl p-8 shadow-[0_0_60px_rgba(239,68,68,.15)]">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold">
                Iron<span className="text-red-500">Core</span>
              </h2>

              <h3 className="text-2xl font-bold mt-5">
                Create Account
              </h3>

              <p className="text-gray-400 mt-2">
                Start your transformation today.
              </p>
            </div>

            {/* Name */}
            <div className="relative mb-5">
              <User
                className="absolute left-4 top-4 text-gray-400"
                size={18}
              />

              <input
                type="text"
                placeholder="Full Name"
                className="w-full bg-black/60 border border-white/10 rounded-xl pl-12 pr-4 py-4 outline-none focus:border-red-500 focus:ring-2 focus:ring-red-500/40 transition"
              />
            </div>

            {/* Email */}
            <div className="relative mb-5">
              <Mail
                className="absolute left-4 top-4 text-gray-400"
                size={18}
              />

              <input
                type="email"
                placeholder="Email Address"
                className="w-full bg-black/60 border border-white/10 rounded-xl pl-12 pr-4 py-4 outline-none focus:border-red-500 focus:ring-2 focus:ring-red-500/40 transition"
              />
            </div>

            {/* Password */}
            <div className="relative mb-5">
              <Lock
                className="absolute left-4 top-4 text-gray-400"
                size={18}
              />

              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                className="w-full bg-black/60 border border-white/10 rounded-xl pl-12 pr-12 py-4 outline-none focus:border-red-500 focus:ring-2 focus:ring-red-500/40 transition"
              />

              <button
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-4 text-gray-400"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            {/* Confirm Password */}
            <div className="relative mb-6">
              <Lock
                className="absolute left-4 top-4 text-gray-400"
                size={18}
              />

              <input
                type="password"
                placeholder="Confirm Password"
                className="w-full bg-black/60 border border-white/10 rounded-xl pl-12 pr-4 py-4 outline-none focus:border-red-500 focus:ring-2 focus:ring-red-500/40 transition"
              />
            </div>

            {/* Password Strength */}
            <div className="mb-6">
              <div className="flex gap-2 mb-3">
                <div className="h-2 rounded-full bg-red-500 w-1/3"></div>
                <div className="h-2 rounded-full bg-red-500/50 w-1/3"></div>
                <div className="h-2 rounded-full bg-white/10 w-1/3"></div>
              </div>

              <div className="grid grid-cols-2 gap-2 text-sm text-gray-400">
                <p>✓ 8+ Characters</p>
                <p>✓ Uppercase</p>
                <p>✓ Number</p>
                <p>✓ Symbol</p>
              </div>
            </div>

            {/* Checkbox */}
            <label className="flex items-start gap-3 text-sm text-gray-400 mb-7">
              <input
                type="checkbox"
                className="accent-red-500 mt-1"
              />

              <span>
                I agree to the{" "}
                <span className="text-red-500 cursor-pointer">
                  Terms
                </span>{" "}
                &{" "}
                <span className="text-red-500 cursor-pointer">
                  Privacy Policy
                </span>
              </span>
            </label>

            {/* Button */}
            <button className="w-full py-4 rounded-xl bg-gradient-to-r from-red-500 to-red-700 hover:scale-[1.02] hover:shadow-[0_0_30px_rgba(239,68,68,.45)] transition-all font-semibold">
              Create Account
            </button>

            <div className="flex items-center my-8">
              <div className="flex-1 h-px bg-white/10" />
              <span className="px-4 text-gray-500 text-sm">OR</span>
              <div className="flex-1 h-px bg-white/10" />
            </div>

            {/* Social Buttons */}
            <div className="space-y-3">
              <button className="w-full py-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition">
                Continue with Google
              </button>

              <button className="w-full py-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition">
                Continue with GitHub
              </button>
            </div>

            <p className="text-center text-gray-400 mt-8">
              Already have an account?{" "}
              <span className="text-red-500 font-semibold cursor-pointer hover:underline">
                Sign In
              </span>
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
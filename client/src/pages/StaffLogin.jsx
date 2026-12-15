import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FiLock,
  FiUser,
  FiEye,
  FiEyeOff,
  FiArrowRight,
  FiShield,
} from "react-icons/fi";

const API_URL = "https://undehospitalserver.onrender.com/api";
const StaffLogin = () => {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username: username.trim(),
          password,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Invalid Staff ID or password.");
      }

      if (!data.token) {
        throw new Error("Authentication token was not received.");
      }

      // Save JWT token
      localStorage.setItem("hospitalToken", data.token);

      // Save wardboy details
      if (data.wardboy) {
        localStorage.setItem("hospitalWardboy", JSON.stringify(data.wardboy));
      }

      // Redirect to dashboard
      navigate("/staff/dashboard", { replace: true });
    } catch (err) {
      setError(err.message || "Unable to login. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#F3F8F7] px-4 py-5 sm:px-6 lg:px-8 lg:py-4">
      {/* Background Decorations */}
      <div className="pointer-events-none absolute -left-32 -top-32 h-80 w-80 rounded-full bg-[#073C42]/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -right-32 h-80 w-80 rounded-full bg-[#D9681E]/10 blur-3xl" />

      {/* Login Container */}
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="relative z-10 flex w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-white bg-white shadow-[0_20px_60px_rgba(7,60,66,0.14)] lg:h-[min(540px,calc(100vh-32px))] lg:min-h-[440px] lg:flex-row"
      >
        {/* LEFT BRANDING PANEL */}
        <div className="relative flex flex-col items-center justify-center overflow-hidden bg-[#073C42] px-6 py-8 text-center text-white sm:px-10 lg:w-[42%] lg:px-8 lg:py-6">
          <div className="absolute -right-20 -top-20 h-56 w-56 rounded-full border border-white/10" />
          <div className="absolute -bottom-24 -left-20 h-64 w-64 rounded-full border border-white/10" />
          <div className="absolute right-10 top-10 h-20 w-20 rounded-full bg-[#D9681E]/10 blur-xl" />

          <div className="relative z-10">
            {/* Logo */}
            <Link to="/" className="inline-flex items-center justify-center">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="h-20 w-20 overflow-hidden rounded-full border-4 border-white/20 bg-white shadow-lg sm:h-24 sm:w-24"
              >
                <img
                  src="/images/unde-logo.png"
                  alt="UNDE Hospital Logo"
                  className="h-full w-full object-cover"
                />
              </motion.div>
            </Link>

            <h1 className="mt-4 text-2xl font-extrabold tracking-wide sm:text-3xl">
              UNDE HOSPITAL
            </h1>

            <p className="mt-2 text-[10px] font-bold uppercase tracking-[0.3em] text-[#F4A261]">
              Mental Health Care
            </p>

            <div className="mx-auto mt-5 h-1 w-14 rounded-full bg-[#D9681E]" />

            <h2 className="mt-5 text-lg font-semibold leading-relaxed sm:text-xl">
              Compassionate Care.
              <br />
              Professional Healing.
            </h2>

            <p className="mx-auto mt-3 max-w-xs text-xs leading-6 text-white/60">
              Staff access to hospital operations and patient management.
            </p>

            <div className="mx-auto mt-5 flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-xs text-white/80">
              <FiShield className="text-[#F4A261]" />
              Authorized Staff Access
            </div>
          </div>
        </div>

        {/* RIGHT LOGIN PANEL */}
        <div className="flex flex-1 flex-col justify-center px-6 py-7 sm:px-10 lg:px-12 lg:py-6">
          <div className="mb-6">
            <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#D9681E]">
              Staff Portal
            </span>

            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#073C42]">
              Welcome Back
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              Sign in with your staff credentials to continue.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            {/* Staff ID */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-[#073C42]">
                Staff ID
              </label>

              <div className="flex items-center rounded-xl border border-gray-200 bg-[#F8FAFA] px-4 transition focus-within:border-[#073C42] focus-within:ring-4 focus-within:ring-[#073C42]/10">
                <FiUser className="text-lg text-[#D9681E]" />

                <input
                  type="text"
                  value={username}
                  onChange={(e) => {
                    setUsername(e.target.value);
                    setError("");
                  }}
                  placeholder="Enter your Staff ID"
                  autoComplete="username"
                  required
                  disabled={loading}
                  className="w-full bg-transparent px-3 py-3.5 text-sm text-gray-800 outline-none disabled:opacity-60"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-[#073C42]">
                Password
              </label>

              <div className="flex items-center rounded-xl border border-gray-200 bg-[#F8FAFA] px-4 transition focus-within:border-[#073C42] focus-within:ring-4 focus-within:ring-[#073C42]/10">
                <FiLock className="text-lg text-[#D9681E]" />

                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setError("");
                  }}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  required
                  disabled={loading}
                  className="w-full bg-transparent px-3 py-3.5 text-sm text-gray-800 outline-none disabled:opacity-60"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="text-gray-400 transition hover:text-[#073C42]"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  disabled={loading}
                >
                  {showPassword ? <FiEyeOff /> : <FiEye />}
                </button>
              </div>
            </div>

            {/* Error */}
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-lg border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-600"
              >
                {error}
              </motion.div>
            )}

            {/* Sign In */}
            <motion.button
              whileHover={!loading ? { scale: 1.01 } : {}}
              whileTap={!loading ? { scale: 0.98 } : {}}
              type="submit"
              disabled={loading}
              className="group flex w-full items-center justify-center gap-3 rounded-xl bg-[#073C42] py-3.5 font-bold text-white shadow-lg shadow-[#073C42]/15 transition duration-300 hover:bg-[#D9681E] disabled:cursor-not-allowed disabled:opacity-70"
            >
              {loading ? "Signing In..." : "Sign In to Dashboard"}

              {!loading && (
                <FiArrowRight className="transition duration-300 group-hover:translate-x-1" />
              )}
            </motion.button>
          </form>

          {/* Footer */}
          <div className="mt-6 border-t border-gray-100 pt-4">
            <div className="flex items-center justify-center gap-2 text-xs text-gray-400">
              <FiShield className="text-[#073C42]" />
              UNDE Hospital Staff Portal
            </div>

            <Link
              to="/"
              className="mt-3 block text-center text-sm font-semibold text-[#073C42] transition hover:text-[#D9681E]"
            >
              ← Back to Hospital Website
            </Link>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default StaffLogin;

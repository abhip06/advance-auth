import { useEffect, useState } from "react";
import { z } from "zod";
import { motion } from "framer-motion";
import Spinner from "../components/Spinner";
import { Link, useNavigate } from "react-router-dom";
import axios from "../Api";
import { toast } from "react-toastify";

import { FaGithub } from "react-icons/fa6";
import { FcGoogle } from "react-icons/fc";
import { LuEye, LuEyeOff } from "react-icons/lu";
import { useSelector } from "react-redux";

// Zod Validation Schema
const loginValidation = z.object({
  email: z.email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<{ email?: string[]; password?: string[] }>({});

  const navigate = useNavigate();

  const authStatus = useSelector((state: any) => state.auth.authStatus);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});
    setLoading(true);

    const validate = loginValidation.safeParse({ email, password });
    if (!validate.success) {
      setErrors({
        email: [],
        password: [],
      });
      setLoading(false);
      return;
    }

    const data = {
      email: validate.data.email,
      password: validate.data.password
    };

    try {
      const response = await axios.post(
        "/api/v1/auth/login",
        JSON.stringify(data),
        {
          headers: { "Content-Type": "application/json" },
        }
      );
      if (response.data?.statusCode === 200) {
        toast.success(response.data.message);
        localStorage.setItem("email", email);
        navigate("/verify-account");
      }

    } catch (error: any) {
      toast.error(error.response.data.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (authStatus) {
      navigate("/");
    }
  }, [authStatus, navigate]);

  return (
    <div className="flex flex-col-reverse md:flex-row min-h-screen text-gray-800 relative overflow-hidden">
      {/* Floating Blob Animations */}
      <div className="absolute -top-20 -left-20 w-72 h-72 bg-orange-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
      <div className="absolute bottom-20 -left-20 w-72 h-72 bg-violet-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
      <div className="absolute top-1/2 left-96 w-72 h-72 bg-pink-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>

      {/* Left-hand side: Login Form */}
      <motion.div
        initial={{ x: -80, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 70, damping: 15, duration: 0.6 }}
        className="md:w-1/2 flex items-center justify-center px-5 py-8 md:px-0 md:py-0 relative z-10"
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="w-full max-w-md p-6 md:p-8 bg-white/55 backdrop-blur-lg rounded-2xl shadow-xl border border-gray-200"
        >
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Sign In</h2>

          {/* Social Login Buttons */}
          <div className="space-y-4">
            <button
              className="w-full flex items-center justify-center px-4 py-2 border border-gray-300 rounded-md shadow-sm bg-white hover:bg-gray-50 transition-transform transform hover:scale-105 cursor-pointer"
              disabled={loading}
            >
              <FcGoogle className="mr-2 text-xl" />
              Sign in with Google
            </button>
            <button
              className="w-full flex items-center justify-center px-4 py-2 border border-gray-300 rounded-md shadow-sm bg-white hover:bg-gray-50 transition-transform transform hover:scale-105 cursor-pointer"
              disabled={loading}
            >
              <FaGithub className="mr-2 text-xl" />
              Sign in with GitHub
            </button>
          </div>

          {/* Divider */}
          <div className="flex items-center my-6">
            <div className="flex-grow h-px bg-gray-300"></div>
            <span className="mx-4 text-gray-400">OR</span>
            <div className="flex-grow h-px bg-gray-300"></div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                Email Address
              </label>
              <input
                type="email"
                id="email"
                value={email}
                autoComplete="username"
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="Enter your email"
                className={`mt-1 block w-full border rounded-md p-3 focus:ring-orange-200 focus:border-orange-500 outline-none ${errors.email ? "border-red-500" : "border-gray-300"
                  }`}
              />
              {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email[0]}</p>}
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  value={password}
                  autoComplete="current-password"
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  placeholder="Enter your password"
                  className={`mt-1 block w-full border rounded-md p-3 pr-10 focus:ring-orange-200 focus:border-orange-500 outline-none ${errors.password ? "border-red-500" : "border-gray-300"
                    }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute inset-y-0 right-3 flex items-center text-gray-500 cursor-pointer"
                >
                  {showPassword ? <LuEye className="w-5 h-5" /> : <LuEyeOff className="w-5 h-5" />}
                </button>
              </div>
              {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password[0]}</p>}
            </div>

            <div className="text-orange-500 text-sm cursor-pointer hover:underline">Forgot password?</div>

            <button
              type="submit"
              className="w-full flex justify-center items-center py-3 px-4 rounded-md shadow-md text-sm font-medium text-white bg-orange-500 hover:bg-orange-600 focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 transition-colors disabled:bg-orange-300 disabled:cursor-not-allowed"
              disabled={loading}
            >
              {loading ? (
                <>
                  <Spinner /> <span className="ml-2">Signing In...</span>
                </>
              ) : (
                "Sign In"
              )}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-gray-500">
            Don’t have an account?{" "}
            <Link to="/sign-up" className="font-medium text-orange-500 hover:text-orange-600 hover:underline">
              Sign Up
            </Link>
          </p>
        </motion.div>
      </motion.div>

      {/* Right-hand side: Illustration */}
      <motion.div
        initial={{ x: 80, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 70, damping: 15, duration: 0.6, delay: 0.2 }}
        className="md:w-1/2 flex items-center justify-center bg-gradient-to-l from-orange-200 to-orange-50 px-5 py-8 md:px-0 md:py-0 relative z-10"
      >
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="text-center max-w-md"
        >
          <h1 className="text-4xl md:text-5xl font-extrabold text-orange-500 mb-4 drop-shadow-sm">
            Welcome Back Creator
          </h1>
          <p className="text-gray-700 max-w-md mx-auto text-base md:text-lg leading-relaxed mb-6">
            Sign in to seamlessly integrate with our cutting-edge AI platform.
          </p>
          <div className="rounded-2xl shadow-xl overflow-hidden transform hover:scale-105 transition-transform duration-500 ease-in-out">
            <img
              src="/sign-in.svg"
              alt="AI illustration for login"
              className="w-full h-auto object-cover"
            />
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Login;

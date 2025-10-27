import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Spinner from "../components/Spinner";
import { LuEye, LuEyeOff } from "react-icons/lu";
import { FaGithub } from "react-icons/fa6";
import { FcGoogle } from "react-icons/fc";
import { Link, useNavigate } from "react-router-dom";
import { registerValidation } from "../validations/user.validation";
import axios from "../Api";
import { toast } from "react-toastify";
import { useSelector } from "react-redux";

const Register = () => {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phoneNo, setPhoneNo] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<{
    firstName?: string[];
    lastName?: string[];
    email?: string[];
    phoneNumber?: string[];
    password?: string[];
  }>({});

  const navigate = useNavigate();

  const authStatus = useSelector((state: any) => state.auth.authStatus);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});
    setLoading(true);

    const validate = registerValidation.safeParse({
      firstName,
      lastName,
      email,
      phoneNo,
      password,
    });

    if (!validate.success) {
      const formatted = validate.error.format();
      setErrors({
        firstName: formatted.firstName?._errors,
        lastName: formatted.lastName?._errors,
        email: formatted.email?._errors,
        phoneNumber: formatted.phoneNo?._errors,
        password: formatted.password?._errors,
      });
      setLoading(false);
      return;
    }

    const data = {
      firstName: validate.data.firstName,
      lastName: validate.data.lastName,
      email: validate.data.email,
      phoneNo: validate.data.phoneNo,
      password: validate.data.password,
    };

    try {
      const response = await axios.post(
        "/api/v1/auth/register",
        JSON.stringify(data),
        {
          headers: { "Content-Type": "application/json" },
        }
      );
      if (response.data?.statusCode === 200) {
        console.log(response.data);
        navigate("/verify-email");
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
    <motion.div
      className="flex flex-col md:flex-row min-h-screen text-gray-800 relative overflow-hidden bg-gradient-to-br from-orange-50 to-white"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      {/* Animated blobs */}
      <motion.div
        className="absolute -top-20 -right-20 w-72 h-72 bg-orange-200 rounded-full mix-blend-multiply filter blur-xl opacity-70"
        animate={{ x: [0, 30, -20, 0], y: [0, -50, 20, 0], scale: [1, 1.1, 0.9, 1] }}
        transition={{ repeat: Infinity, duration: 7 }}
      />
      <motion.div
        className="absolute bottom-20 -right-20 w-72 h-72 bg-violet-200 rounded-full mix-blend-multiply filter blur-xl opacity-70"
        animate={{ x: [0, -20, 30, 0], y: [0, 40, -40, 0], scale: [1, 1.05, 0.95, 1] }}
        transition={{ repeat: Infinity, duration: 8 }}
      />
      <motion.div
        className="absolute top-1/2 right-96 w-72 h-72 bg-pink-200 rounded-full mix-blend-multiply filter blur-xl opacity-70"
        animate={{ x: [0, 20, -25, 0], y: [0, -20, 20, 0], scale: [1, 1.1, 0.9, 1] }}
        transition={{ repeat: Infinity, duration: 9 }}
      />

      {/* Left side */}
      <motion.div
        className="md:w-1/2 flex items-center justify-center bg-gradient-to-r from-orange-200 to-orange-50 px-5 py-8 md:py-0 md:px-0 relative z-10"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
      >
        <div className="text-center max-w-md">
          <motion.h1
            className="text-4xl md:text-5xl font-extrabold text-orange-500 mb-4 drop-shadow-sm"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            Unlock AI Insights
          </motion.h1>
          <motion.p
            className="text-gray-700 max-w-md mx-auto text-base md:text-lg leading-relaxed mb-6"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            Create your account to seamlessly integrate with our cutting-edge AI platform.
          </motion.p>

          <motion.div
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 200 }}
            className="rounded-2xl shadow-xl overflow-hidden"
          >
            <img
              src="/sign-up.svg"
              alt="AI illustration for sign up"
              className="w-full h-auto object-cover"
            />
          </motion.div>
        </div>
      </motion.div>

      {/* Right side form */}
      <motion.div
        className="md:w-1/2 flex items-center justify-center px-5 py-8 md:px-0 md:py-0 relative z-10"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.7 }}
      >
        <motion.div
          className="w-full max-w-md p-6 md:p-8 bg-white/60 backdrop-blur-xl rounded-2xl shadow-xl border border-gray-200"
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.6 }}
        >
          <motion.h2
            className="text-3xl font-bold text-gray-900 mb-6 text-center"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
          >
            Create Your Account
          </motion.h2>

          {/* Social signup */}
          <div className="space-y-3 mb-4">
            <motion.a
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              href={loading ? "#" : "/api/auth/google"}
              className={`w-full flex items-center justify-center px-4 py-2 border border-gray-300 rounded-md shadow-sm bg-white transition-transform ${loading ? "opacity-60 pointer-events-none" : "hover:shadow-md"
                }`}
            >
              <FcGoogle className="mr-2 text-xl" /> Sign up with Google
            </motion.a>

            <motion.a
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              href={loading ? "#" : "/api/auth/github"}
              className={`w-full flex items-center justify-center px-4 py-2 border border-gray-300 rounded-md shadow-sm bg-white transition-transform ${loading ? "opacity-60 pointer-events-none" : "hover:shadow-md"
                }`}
            >
              <FaGithub className="mr-2 text-xl" /> Sign up with GitHub
            </motion.a>
          </div>

          {/* Divider */}
          <div className="flex items-center my-4">
            <div className="flex-grow h-px bg-gray-300"></div>
            <span className="mx-4 text-gray-400">OR</span>
            <div className="flex-grow h-px bg-gray-300"></div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* First & Last Name */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                {
                  label: "First Name",
                  value: firstName,
                  setValue: setFirstName,
                  error: errors.firstName,
                  placeholder: "First name",
                },
                {
                  label: "Last Name",
                  value: lastName,
                  setValue: setLastName,
                  error: errors.lastName,
                  placeholder: "Last name",
                },
              ].map((field, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + i * 0.1 }}
                >
                  <label className="block text-sm font-medium text-gray-700">{field.label}</label>
                  <input
                    type="text"
                    value={field.value}
                    onChange={(e) => field.setValue(e.target.value)}
                    placeholder={field.placeholder}
                    className={`mt-1 block w-full border rounded-md p-3 focus:ring-orange-200 focus:border-orange-500 outline-none ${field.error ? "border-red-500" : "border-gray-300"
                      }`}
                  />
                  {field.error && <p className="text-red-500 text-sm mt-1">{field.error[0]}</p>}
                </motion.div>
              ))}
            </div>

            {/* Email */}
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }}>
              <label className="block text-sm font-medium text-gray-700">Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className={`mt-1 block w-full border rounded-md p-3 focus:ring-orange-200 focus:border-orange-500 outline-none ${errors.email ? "border-red-500" : "border-gray-300"
                  }`}
              />
              {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email[0]}</p>}
            </motion.div>

            {/* Phone */}
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }}>
              <label className="block text-sm font-medium text-gray-700">Phone Number</label>
              <input
                type="tel"
                value={phoneNo}
                onChange={(e) => setPhoneNo(e.target.value)}
                placeholder="Enter phone number"
                className={`mt-1 block w-full border rounded-md p-3 focus:ring-orange-200 focus:border-orange-500 outline-none ${errors.phoneNumber ? "border-red-500" : "border-gray-300"
                  }`}
              />
              {errors.phoneNumber && <p className="text-red-500 text-sm mt-1">{errors.phoneNumber[0]}</p>}
            </motion.div>

            {/* Password */}
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9 }}>
              <label className="block text-sm font-medium text-gray-700">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Set your password"
                  className={`mt-1 block w-full border rounded-md p-3 pr-10 focus:ring-orange-200 focus:border-orange-500 outline-none ${errors.password ? "border-red-500" : "border-gray-300"
                    }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((p) => !p)}
                  className="absolute inset-y-0 right-3 flex items-center text-gray-500 cursor-pointer"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <LuEye className="w-5 h-5" /> : <LuEyeOff className="w-5 h-5" />}
                </button>
              </div>
              {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password[0]}</p>}
            </motion.div>

            {/* Submit */}
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              type="submit"
              disabled={loading}
              className="w-full flex justify-center items-center py-3 px-4 rounded-md shadow-md text-sm font-medium text-white bg-orange-500 hover:bg-orange-600 cursor-pointer focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 transition-colors disabled:bg-orange-300 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <Spinner /> <span className="ml-2">Signing Up...</span>
                </>
              ) : (
                "Sign Up"
              )}
            </motion.button>
          </form>

          <motion.p
            className="mt-6 text-center text-sm text-gray-500"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
          >
            Already have an account?{" "}
            <Link to="/sign-in" className="font-medium text-orange-500 hover:text-orange-600 hover:underline">
              Sign In
            </Link>
          </motion.p>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export default Register;

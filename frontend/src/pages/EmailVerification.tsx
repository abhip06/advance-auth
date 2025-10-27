import React, { useEffect, useState } from 'react';
import { motion, type Variants } from 'framer-motion';
import { useNavigate, useParams } from 'react-router-dom';
import axios from "../Api";
import Loader from '../components/Loader';

import { FaRegCircleCheck } from "react-icons/fa6";
import { RxCrossCircled } from "react-icons/rx";

const EmailVerification: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [verificationStatus, setVerificationStatus] = useState<'success' | 'error' | null>(null);
  const [message, setMessage] = useState("Verifying your email...");

  const navigate = useNavigate();
  const { token } = useParams<{ token: string }>();

  const containerVariants: Variants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
        type: "spring",
        stiffness: 60,
      },
    },
  };

  const verifyToken = async function () {
    if (!token) {
      setVerificationStatus('error');
      setMessage("Verification token is missing from the URL.");
      setLoading(false);
      return;
    }

    try {
      const response = await axios.post(
        `/api/v1/auth/verify-email/${token}`,
        {},
        {
          headers: { "Content-Type": "application/json" },
        }
      );

      if (response.status === 200) {
        setVerificationStatus('success');
        setMessage(response.data.message || "Email verified successfully. Your account has been created.");
        console.log(response.data.data);
      }
    } catch (error: any) {
      setVerificationStatus('error');
      setMessage(error.response?.data?.message || "Verification failed. The link may be expired or invalid.");
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    verifyToken();
  }, [token]); // Dependency array includes 'token' to run verification when component mounts

  if (loading) {
    return <Loader />;
  }

  // --- Render different UIs based on verification status ---
  const isSuccess = verificationStatus === 'success';

  return (
    <div className="min-h-[700px] flex items-center justify-center bg-gray-50 p-4">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-sm text-center"
      >

        {/* Icon based on status */}
        {isSuccess ? (
          <FaRegCircleCheck className="h-20 w-20 text-orange-500 mx-auto mb-6 p-2 bg-orange-100 rounded-full" />
        ) : (
          <RxCrossCircled className="h-20 w-20 text-red-500 mx-auto mb-6 p-2 bg-red-100 rounded-full" />
        )}

        {/* Title based on status */}
        <h1 className="text-3xl font-extrabold text-gray-900 mb-3">
          {isSuccess ? "Email Verified Successfully!" : "Verification Failed"}
        </h1>

        {/* Message */}
        <p className="text-base text-gray-600 mb-8">
          <strong>{message}</strong>
          {!isSuccess && <br />}
          {!isSuccess && <span className="text-sm text-gray-500">Please try requesting a new link or contact support.</span>}
        </p>

        {/* Action Button: Redirects to Sign In regardless of final status */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => navigate('/sign-in')}
          className="w-full py-3 text-white text-md font-bold rounded-lg bg-gradient-to-r from-orange-500 to-pink-500 transition duration-300 shadow-md cursor-pointer"
        >
          {isSuccess ? "Proceed to Sign In" : "Go to Sign In"}
        </motion.button>

      </motion.div>
    </div>
  );
};

export default EmailVerification;
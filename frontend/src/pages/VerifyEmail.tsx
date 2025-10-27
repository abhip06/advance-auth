import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate, useLocation } from 'react-router-dom';
import { BiMailSend } from 'react-icons/bi';
import type { Variants } from 'framer-motion';
import Loader from '../components/Loader';
import { useSelector } from 'react-redux';

const VerifyEmail: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const authStatus = useSelector((state: any) => state.auth.authStatus);

  const [serverMessage, setServerMessage] = useState(
    location.state?.message || "A verification link has been sent to your email. Please check your Inbox."
  );

  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (authStatus) {
      navigate("/");
      return;
    }

    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 500);

    return () => clearTimeout(timer);
  }, [authStatus, navigate]);

  const containerVariants: Variants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.8,
        type: "spring",
        stiffness: 70,
      },
    },
  };

  if (isLoading) {
    return <Loader />;
  }

  return (
    <div className="min-h-[700px] flex items-center justify-center bg-gray-50">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-md w-full text-center"
      >
        {/* Success Icon (Orange Themed) */}
        <BiMailSend className="h-16 w-16 text-orange-600 mx-auto mb-6 p-2 bg-orange-100 rounded-full" />

        {/* Title */}
        <h1 className="text-3xl font-extrabold text-gray-900 mb-3">
          Verification Required
        </h1>

        {/* Server Message */}
        <p className="text-lg text-gray-800 mb-8 font-semibold">
          {/* Display the message returned by the server */}
          {serverMessage}
        </p>

        {/* Instructions */}
        <ul className="text-left text-sm text-gray-700 mb-8 space-y-3">
          <li className="flex items-start">
            <span className="text-orange-500 mr-2 font-bold">1.</span>
            <p>
              Check your <strong>inbox</strong> and <strong>spam/junk</strong> folder for the email from us.
            </p>
          </li>
          <li className="flex items-start">
            <span className="text-orange-500 mr-2 font-bold">2.</span>
            <p>
              Click the verification link to <strong>confirm</strong> your email address and activate your account.
            </p>
          </li>
          <li className="flex items-start">
            <span className="text-orange-500 mr-2 font-bold">3.</span>
            <p>
              The link is valid for <strong>5 minutes</strong>. If it expires, you can request a new one on the login page.
            </p>
          </li>
        </ul>

        {/* Action Button */}
        <button
          onClick={() => navigate('/')}
          className="w-full py-3 text-white text-md font-semibold rounded-lg bg-orange-500 hover:bg-orange-600 transition duration-300 shadow-md transform hover:scale-[1.01] cursor-pointer"
        >
          Go to Home Page
        </button>

      </motion.div>
    </div>
  );
};

export default VerifyEmail;
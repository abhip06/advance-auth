// src/components/Hero.tsx (Orange Theme)

import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Hero: React.FC = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
    },
  };

  return (
    <section id="home" className="relative h-[85vh] flex items-center justify-center overflow-hidden bg-gray-900">

      {/* Background Video Element */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute z-0 w-full h-full object-cover opacity-75"
      >
        <source src="/bg-hero.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Content Overlay */}
      <div className="absolute inset-0 bg-black/50 z-10" />

      {/* Text Content */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-20 max-w-4xl mx-auto text-center px-4"
      >
        <motion.h1
          variants={itemVariants}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-7xl font-extrabold text-white leading-tight mb-4"
        >
          Amplify Your Voice. <br className="hidden sm:inline" />
          {/* Orange Gradient Title */}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-pink-500">
            Automate Your Influence.
          </span>
        </motion.h1>

        <motion.p
          variants={itemVariants}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-xl text-white mb-10 max-w-2xl mx-auto"
        >
          Harness the power of AI to effortlessly manage, optimize, and grow your social media presence across all platforms.
        </motion.p>

        {/* Orange CTA Button */}
        <motion.div
          variants={itemVariants}
          transition={{ duration: 0.8, delay: 0.4 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.98 }}
        >
          <Link
            to="/pricing"
            className="inline-block px-12 py-4 text-lg font-semibold text-white rounded-full bg-gradient-to-r from-orange-500 to-pink-500 transition duration-300 ease-in-out shadow-xl"
          >
            Start Free Trial
          </Link>
        </motion.div>


        {/* Subtle Scroll Hint Animation */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ repeat: Infinity, repeatType: "reverse", duration: 1, delay: 1 }}
          className="absolute bottom-[-4rem] left-1/2 transform -translate-x-1/2 text-white/70"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
import React from 'react';
import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { FaRocket, FaGlobe, FaLightbulb } from 'react-icons/fa'; // React Icons for visuals

// --- Animation Variants for Reusability ---
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.1,
    },
  },
};

const itemVariants: Variants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { type: "spring", stiffness: 100 },
  },
};

// --- Team Member Data ---
interface TeamMember {
  name: string;
  role: string;
  imageAlt: string;
}

const teamMembers: TeamMember[] = [
    { name: 'Ravi Sharma', role: 'Chief Executive Officer', imageAlt: 'Profile picture of Ravi Sharma' },
    { name: 'Priya Singh', role: 'Head of Product Development', imageAlt: 'Profile picture of Priya Singh' },
    { name: 'Amit Desai', role: 'Chief Technology Officer', imageAlt: 'Profile picture of Amit Desai' },
    { name: 'Sneha Rao', role: 'Lead AI Scientist', imageAlt: 'Profile picture of Sneha Rao' },
];

// --- Team Member Card Component ---
const TeamCard: React.FC<{ member: TeamMember, index: number }> = ({ member, index }) => {
    const cardVariants: Variants = {
        hidden: { opacity: 0, scale: 0.95 },
        visible: {
            opacity: 1,
            scale: 1,
            transition: { delay: index * 0.15, type: 'tween' }
        },
    };

    return (
        <motion.div
            variants={cardVariants}
            className="p-6 bg-white rounded-xl shadow-lg border border-gray-100 text-center transition duration-300 hover:shadow-orange-400/50"
        >
            {/* Placeholder for actual image */}
            <div className="w-24 h-24 mx-auto rounded-full bg-orange-100 flex items-center justify-center mb-4">
                <span className="text-4xl text-orange-600">👤</span>
            </div>
            <h4 className="text-xl font-bold text-gray-900">{member.name}</h4>
            <p className="text-sm text-orange-600 font-medium">{member.role}</p>
        </motion.div>
    );
};


// --- Main About Component ---
const About: React.FC = () => {
  return (
    <div className="bg-gray-50">
      
      {/* 1. Hero Section: Dark Background with Orange Gradient */}
      <section className="py-24 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-5xl md:text-7xl font-extrabold mb-4"
          >
            We're building the future of <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-yellow-600">
                Digital Influence.
            </span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-orange-200 max-w-3xl mx-auto"
          >
            AIFlow was founded on the belief that powerful automation should be accessible, intelligent, and seamless across every platform.
          </motion.p>
        </div>
      </section>

      ---

      {/* 2. Mission & Vision Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div 
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center"
            >
                {/* Core Value 1: Mission */}
                <motion.div variants={itemVariants} className="p-6">
                    <FaRocket className="h-10 w-10 mx-auto mb-4 text-orange-600" />
                    <h3 className="text-2xl font-bold text-gray-900 mb-3">Our Mission</h3>
                    <p className="text-gray-600">
                        To **empower** every creator and brand with cutting-edge AI tools that eliminate manual work, enabling hyper-focused strategy and engagement.
                    </p>
                </motion.div>

                {/* Core Value 2: Innovation */}
                <motion.div variants={itemVariants} className="p-6">
                    <FaLightbulb className="h-10 w-10 mx-auto mb-4 text-orange-600" />
                    <h3 className="text-2xl font-bold text-gray-900 mb-3">Innovation Focus</h3>
                    <p className="text-gray-600">
                        We relentlessly pursue **innovation**, integrating the latest machine learning and network APIs to keep our users ahead of the digital curve.
                    </p>
                </motion.div>
                
                {/* Core Value 3: Global Reach */}
                <motion.div variants={itemVariants} className="p-6">
                    <FaGlobe className="h-10 w-10 mx-auto mb-4 text-orange-600" />
                    <h3 className="text-2xl font-bold text-gray-900 mb-3">Global Impact</h3>
                    <p className="text-gray-600">
                        We are committed to providing a **unified platform** that breaks down geographical barriers and social network silos for true global reach.
                    </p>
                </motion.div>
            </motion.div>
        </div>
      </section>

      ---

      {/* 3. The Team Section */}
      <section className="py-20 bg-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true, amount: 0.5 }}
                className="text-center mb-12"
            >
                <h2 className="text-4xl font-extrabold text-gray-900">
                    Meet the <span className="text-orange-600">Passionate Team</span>
                </h2>
                <p className="mt-4 text-lg text-gray-500">
                    We are engineers, creators, and data scientists dedicated to automating your success.
                </p>
            </motion.div>

            {/* Team Cards Grid */}
            <motion.div 
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
            >
                {teamMembers.map((member, index) => (
                    <TeamCard key={index} member={member} index={index} />
                ))}
            </motion.div>
        </div>
      </section>
    </div>
  );
};

export default About;
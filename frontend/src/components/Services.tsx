// src/components/Services.tsx (Orange Theme)

import React from 'react';
import { motion } from 'framer-motion';
import type { Service } from '../types';

// Data remains the same, but the component uses orange classes
const servicesData: Service[] = [
  { icon: '🚀', title: 'One-Click Multi-Platform Posting', description: 'Publish your content instantly and simultaneously across all your connected social media handles in a single click, saving you countless hours.' },
  { icon: '📊', title: 'Unified Content Management Hub', description: 'Manage all your scheduled, published, and draft posts across every network from one intuitive, streamlined dashboard.' },
  { icon: '🧠', title: 'AI-Powered Cross-Channel Insights', description: 'Receive intelligent, actionable recommendations and predictive analytics based on the combined performance of all your social posts.' },
  { icon: '📈', title: 'Comprehensive Analytics & Reporting', description: 'Access consolidated, easy-to-read performance analytics and in-depth reports for all your social media activity in one place.' },
];

interface ServiceCardProps extends Service {
  index: number;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ icon, title, description, index }) => {
  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        delay: index * 0.1,
      }
    },
  };

  return (
    <motion.div
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      className="p-8 bg-white rounded-xl shadow-2xl hover:shadow-orange-300/50 transition duration-500 transform hover:-translate-y-2 border border-gray-100"
    >
      <div className="text-4xl mb-4 p-3 bg-gradient-to-r from-orange-100 to-pink-100 rounded-full inline-block">
        {icon}
      </div>
      <h3 className="text-xl font-bold text-gray-900 mb-3">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </motion.div>
  );
};

const Services: React.FC = () => {
  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-extrabold text-gray-900 sm:text-5xl">
            Everything You Need to{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-pink-500">
              Automate Growth
            </span>
          </h2>
          <p className="mt-4 text-xl text-gray-500 max-w-3xl mx-auto">
            Our AI platform takes the effort out of social media management, letting you focus on strategy and creativity.
          </p>
        </div>

        {/* Service Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {servicesData.map((service, index) => (
            <ServiceCard
              key={service.title}
              {...service}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
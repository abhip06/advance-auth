// src/components/Testimonials.tsx (Orange Theme)

import React from 'react';
import { motion } from 'framer-motion';
import type { Testimonial } from '../types';

// Data remains the same
const testimonialsData: Testimonial[] = [
  { quote: "AI Flow transformed my strategies! I went from spending 10 hours a week on scheduling to less than 1 hour. The AI insights are game-changing.", name: "Sarah Chen", title: "Social Media Strategist" },
  { quote: "The unified dashboard is brilliant. It simplified our multi-client management and made reporting a breeze. Highly recommend for agencies.", name: "Mark Davis", title: "Startup Founder" },
  { quote: "I can't believe the level of detail in the analytics. It measures ROI so accurately. This platform is a must-have for serious growth.", name: "Chloe Lee", title: "Content Creator | Pro" },
  { quote: "Flawless one-click posting! It's super reliable and the optimal time suggestions mean my posts always get maximum reach.", name: "Jordan Bell", title: "Marketing Lead, TechCo" },
];

const TestimonialCard: React.FC<Testimonial> = ({ quote, name, title }) => (
  <div className="flex flex-col justify-between p-6 bg-white rounded-xl shadow-lg border border-gray-100 min-w-[300px] md:min-w-[400px] h-64 mx-4">
    <div className="flex items-center mb-4">
      <span className="text-2xl mr-2">⭐</span>
      <span className="text-orange-600 font-bold">5.0</span> {/* Orange Star Rating */}
    </div>
    <p className="text-lg italic text-gray-700 leading-relaxed">"{quote}"</p>
    <div>
      <p className="mt-4 font-bold text-gray-900">{name}</p>
      <p className="text-sm text-orange-500">{title}</p> {/* Orange Title */}
    </div>
  </div>
);

const Testimonials: React.FC = () => {
  const dragLimit = -(testimonialsData.length * 400 - 800); // Constraint adjusted for visual size

  return (
    <section id="testimonials" className="py-20 bg-gradient-to-r from-orange-50 to-pink-50"> {/* Light Orange Background */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true, amount: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
            Trusted By {" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-pink-500">
              Creators Worldwide
            </span>
          </h2>
          <p className="mt-2 text-lg text-gray-500">
            Don't just take our word for it—see how others are automating their success.
          </p>
        </motion.div>

        {/* Framer Motion Carousel Container (Drag functionality remains the same) */}
        <motion.div
          className="overflow-hidden cursor-grab"
          whileTap={{ cursor: "grabbing" }}
        >
          <motion.div
            className="flex py-4"
            drag="x"
            dragConstraints={{ right: 0, left: dragLimit }}
          >
            {testimonialsData.map((testimonial, index) => (
              <TestimonialCard key={index} {...testimonial} />
            ))}
          </motion.div>
        </motion.div>

        <p className="text-center mt-6 text-sm text-gray-500 select-none">
          ← Drag to view more testimonials →
        </p>
      </div>
    </section>
  );
};

export default Testimonials;
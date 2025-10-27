import React from 'react';
import { motion } from 'framer-motion'; 
import type { PricePlan } from '../types';
import PricingCard from '../components/PricingCard';

// --- Data for the Pricing Plans (No Change) ---
const pricingPlans: PricePlan[] = [
  // ... (Data remains the same as previous response) ...
  {
    name: 'Standard',
    price: 'Free',
    currency: '',
    period: 'Forever',
    description: 'Perfect for new creators and individuals just getting started with basic automation.',
    features: [
      { text: '2 Social Media Account', included: true },
      { text: '5 Scheduled Posts/Month', included: true },
      { text: 'Basic Analytics Dashboard', included: true },
      { text: 'Community Support Access', included: true },
      { text: 'AI Content Draft Tool', included: false },
      { text: 'Cross-Platform Simultaneous Posting', included: false },
    ],
    isHighlighted: false,
    ctaText: 'Sign Up - Free',
    ctaLink: '/signup/free',
  },
  {
    name: 'Premium',
    price: '499',
    currency: '₹',
    period: 'per month',
    description: 'The best value plan for growing businesses and serious content professionals.',
    features: [
      { text: '5 Social Media Accounts', included: true },
      { text: 'Unlimited Scheduled Posts', included: true },
      { text: 'Advanced AI Analytics & Reporting', included: true },
      { text: 'Priority Email Support', included: true },
      { text: 'AI Content Draft Tool (Full Access)', included: true },
      { text: 'Cross-Platform Simultaneous Posting', included: true },
    ],
    isHighlighted: true, 
    ctaText: 'Start 7-Day Free Trial',
    ctaLink: '/signup/premium',
  },
  {
    name: 'Business',
    price: 'Pay-as-You-Go',
    currency: '',
    period: 'Custom',
    description: 'Ideal for agencies and large organizations with dynamic, high-volume needs.',
    features: [
      { text: 'Custom Number of Accounts', included: true },
      { text: 'Unlimited Scheduled Posts', included: true },
      { text: 'Dedicated Account Manager', included: true },
      { text: '24/7 Phone & API Support', included: true },
      { text: 'White-Label Reporting', included: true },
      { text: 'Custom Integrations & SSO', included: true },
    ],
    isHighlighted: false,
    ctaText: 'Contact Sales',
    ctaLink: '/contact-sales',
  },
];

const Pricing: React.FC = () => {
  return (
    <section id="pricing" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-4xl font-extrabold text-gray-900 sm:text-5xl"
          >
            Simple, Transparent <span className="text-orange-600">Pricing</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
            className="mt-4 text-xl text-gray-500 max-w-3xl mx-auto"
          >
            Choose the plan that fits your ambition. No hidden fees, just pure automation power.
          </motion.p>
        </div>
        
        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-3 lg:gap-8 items-stretch">
          {pricingPlans.map((plan, index) => (
            <PricingCard 
              key={plan.name} 
              plan={plan} 
              index={index} 
            />
          ))}
        </div>
        
        {/* Fine Print / Disclaimer */}
        <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            viewport={{ once: true }}
            className="mt-16 text-center text-sm text-gray-500"
        >
            <p>Annual billing options available for Premium plan at a 15% discount. All prices are inclusive of taxes.</p>
        </motion.div>

      </div>
    </section>
  );
};

export default Pricing;
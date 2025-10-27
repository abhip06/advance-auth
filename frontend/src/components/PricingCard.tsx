import React from 'react';
import { motion } from 'framer-motion'; 
import { AiOutlineCheckCircle, AiOutlineMinusCircle } from 'react-icons/ai'; 
import type { PricePlan, Feature } from '../types'; 
import type { Variants } from 'framer-motion';

interface FeatureItemProps {
  feature: Feature;
  isPremium: boolean;
}

const FeatureItem: React.FC<FeatureItemProps> = ({ feature, isPremium }) => (
  <li className="flex items-start space-x-3 py-2">
    {feature.included ? (
      <AiOutlineCheckCircle className={`h-5 w-5 flex-shrink-0 ${isPremium ? "text-white" : "text-orange-500"} mt-0.5`} aria-hidden="true" />
    ) : (
      <AiOutlineMinusCircle className="h-5 w-5 flex-shrink-0 text-gray-400 mt-0.5" aria-hidden="true" />
    )}
    <span className={feature.included ? 'text-gray-700' : 'text-gray-500 italic'}>
      {feature.text}
    </span>
  </li>
);


// --- Sub-Component for the Card UI (Variants are fixed here) ---
interface PricingCardProps {
  plan: PricePlan;
  index: number;
}

const PricingCard: React.FC<PricingCardProps> = ({ plan, index }) => {
  const isPremium = plan.isHighlighted;
  
  // FIX: Explicitly type the variants using Variants
  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 50 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        // FIX: Ensure 'type' is one of the allowed literal strings
        type: 'spring', 
        stiffness: 100,
        delay: index * 0.15, 
      }
    },
  };

  const cardClasses = isPremium
    ? 'bg-orange-500 text-white shadow-2xl scale-[1.03]' 
    : 'bg-white text-gray-800 shadow-xl border border-gray-200'; 

  const priceTextClasses = isPremium 
    ? 'text-white' 
    : 'text-gray-800';

  const ctaButtonClasses = isPremium
    ? 'bg-white text-orange-500 hover:bg-gray-100' 
    : 'bg-orange-500 text-white hover:bg-orange-600'; 

  return (
    <motion.div
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      className={`relative rounded-xl p-8 flex flex-col transition duration-300 ease-in-out transform hover:shadow-orange-400/50 ${cardClasses}`}
    >
      {/* ... (Rest of the card content remains the same) ... */}
      
      {/* Popular Badge (only for Premium) */}
      {isPremium && (
        <span className="absolute top-0 right-0 -mt-4 -mr-4 px-4 py-1 text-xs font-bold uppercase tracking-wider bg-amber-400 text-gray-900 rounded-full shadow-lg transform rotate-6">
          Most Popular
        </span>
      )}

      {/* Header */}
      <h3 className={`text-2xl font-bold mb-1 ${isPremium ? 'text-white' : 'text-gray-900'}`}>
        {plan.name}
      </h3>
      <p className={`text-sm mb-6 ${isPremium ? 'text-orange-200' : 'text-gray-500'}`}>
        {plan.description}
      </p>

      {/* Price */}
      <div className="flex items-baseline mb-8">
        <span className={`text-5xl font-extrabold tracking-tight ${priceTextClasses}`}>
          {plan.price === 'Pay-as-You-Go' ? plan.price : `${plan.currency}${plan.price}`}
        </span>
        {plan.price !== 'Free' && plan.price !== 'Pay-as-You-Go' && (
          <span className={`ml-1 text-xl font-medium ${isPremium ? 'text-orange-200' : 'text-gray-500'}`}>
            /{plan.period.split(' ')[1]}
          </span>
        )}
      </div>

      {/* CTA Button */}
      <a
        href={plan.ctaLink}
        className={`block w-full text-center py-3 text-lg font-semibold rounded-lg transition duration-300 shadow-md transform hover:scale-[1.01] ${ctaButtonClasses}`}
      >
        {plan.ctaText}
      </a>

      {/* Feature Separator */}
      <div className="mt-8 mb-4 border-t border-dashed" style={{ borderColor: isPremium ? 'rgba(255, 255, 255, 0.3)' : 'rgb(229, 231, 235)' }} />


      {/* Features List */}
      <ul className="space-y-3 flex-grow" role="list">
        {plan.features.map((feature, idx) => (
          <FeatureItem key={idx} feature={feature} isPremium={isPremium} />
        ))}
      </ul>
    </motion.div>
  );
};

export default PricingCard;
import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, type Variants } from 'framer-motion';
import {
  FaUser,
  FaLock,
  FaCreditCard,
  FaCog,
  FaSignOutAlt
} from 'react-icons/fa';
import { FaCrown } from "react-icons/fa6";
import { AiOutlineApi } from 'react-icons/ai';
import type { IUserData } from '../types';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import Loader from '../components/Loader';

// --- Data & Types (Existing) ---
type SectionKey = 'profile' | 'security' | 'billing' | 'integrations' | 'settings';

interface SidebarItem {
  key: SectionKey;
  icon: React.ReactNode;
  title: string;
}

const sidebarItems: SidebarItem[] = [
  { key: 'profile', icon: <FaUser />, title: 'Personal Profile' },
  { key: 'security', icon: <FaLock />, title: 'Security & Login' },
  { key: 'billing', icon: <FaCreditCard />, title: 'Billing & Plans' },
  { key: 'integrations', icon: <AiOutlineApi />, title: 'Integrations' },
  { key: 'settings', icon: <FaCog />, title: 'App Preferences' },
];

// --- Animation Variants for Content Transition ---
const contentVariants: Variants = {
  initial: { opacity: 0, x: 20 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -20 },
};

// --- UPDATED: Profile Section Component ---
const ProfileSection: React.FC<{ user: IUserData, onSave: (data: Partial<IUserData>) => void }> = ({ user, onSave }) => {
  const [formData, setFormData] = useState<Partial<IUserData>>({
    firstName: user?.firstName,
    lastName: user?.lastName,
    phoneNo: user?.phoneNo,
  });
  const [isSaving, setIsSaving] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    // Simulate API call delay
    setTimeout(() => {
      onSave(formData);
      setIsSaving(false);
      alert("Profile updated successfully!");
    }, 800);
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900">Personal Profile</h2>
      <p className="text-gray-600">Update your basic information and contact details.</p>

      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        {/* Role (Read-Only) */}
        <div>
          <label className="block text-sm font-medium text-gray-500 mb-1">Plan</label>
          <div className="flex gap-2 px-4 text-lg font-semibold text-orange-600 p-2 bg-gradient-to-r from-orange-50 to-pink-50 rounded-md">
            <FaCrown className="w-6 h-6" />
            {user.role}
          </div>
        </div>

        {/* First Name */}
        <div>
          <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-1">First Name</label>
          <input
            type="text"
            id="firstName"
            name="firstName"
            value={formData?.firstName || ''}
            onChange={handleChange}
            className="w-full border-gray-300 rounded-md shadow-sm px-4 py-2 focus:border-orange-500 focus:ring-orange-500"
            required
          />
        </div>

        {/* Last Name */}
        <div>
          <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
          <input
            type="text"
            id="lastName"
            name="lastName"
            value={formData?.lastName || ''}
            onChange={handleChange}
            className="w-full border-gray-300 rounded-md shadow-sm px-4 py-2 focus:border-orange-500 focus:ring-orange-500"
            required
          />
        </div>

        {/* Phone Number */}
        <div>
          <label htmlFor="phoneNo" className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
          <input
            type="tel"
            id="phoneNo"
            name="phoneNo"
            value={formData?.phoneNo || ''}
            onChange={handleChange}
            className="w-full border-gray-300 rounded-md shadow-sm px-4 py-2 focus:border-orange-500 focus:ring-orange-500"
          />
        </div>

        {/* Save Button */}
        <motion.button
          type="submit"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          disabled={isSaving}
          className="mt-3 w-full px-4 py-3 bg-gradient-to-r from-orange-500 to-pink-500 text-white font-bold rounded-md transition duration-150 disabled:bg-orange-400 cursor-pointer"
        >
          {isSaving ? 'Saving...' : 'Save Changes'}
        </motion.button>
      </form>
    </div>
  );
};

// --- Placeholder Components (Not modified in detail) ---
const SecuritySection: React.FC = () => (
  <div className="space-y-6">
    <h2 className="text-2xl font-bold text-gray-900">Security & Login</h2>
    <p className="text-gray-600">Manage your password, two-factor authentication (2FA), and active sessions.</p>
  </div>
);

const BillingSection: React.FC = () => (
  <div className="space-y-6">
    <h2 className="text-2xl font-bold text-gray-900">Billing & Plans</h2>
    <p className="text-gray-600">Your current plan is **Premium (₹499/month)**. Upgrade or manage your payment method.</p>
  </div>
);

const IntegrationsSection: React.FC = () => (
  <div className="space-y-6">
    <h2 className="text-2xl font-bold text-gray-900">Integrations</h2>
    <p className="text-gray-600">Connect your social media accounts and third-party apps.</p>
  </div>
);

const SettingsSection: React.FC = () => (
  <div className="space-y-6">
    <h2 className="text-2xl font-bold text-gray-900">App Preferences</h2>
    <p className="text-gray-600">Configure notification settings and regional preferences.</p>
  </div>
);


const MyAccount: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [activeSection, setActiveSection] = useState<SectionKey>('profile');
  // State to hold and manage user data

  const navigate = useNavigate();
  const { authStatus, userData } = useSelector((state: any) => state.auth);

  // Function to handle updates (simulates an API call response)
  const handleProfileSave = (data: Partial<IUserData>) => {
    // setUserData(prev => ({ ...prev, ...data }));
  };

  const handleLogout = () => {
    // Logic for signing out
    console.log("User logged out.");
  }

  const renderSection = (key: SectionKey) => {
    if (key === 'profile' && !userData) return null;
    switch (key) {
      case 'profile':
        return <ProfileSection user={userData} onSave={handleProfileSave} />;
      case 'security':
        return <SecuritySection />;
      case 'billing':
        return <BillingSection />;
      case 'integrations':
        return <IntegrationsSection />;
      case 'settings':
        return <SettingsSection />;
      default:
        return null;
    }
  };

  useEffect(() => {
    if (!authStatus) {
      navigate("/sign-in");
    }
    setLoading(false);
  }, [authStatus, navigate]);

  if (loading || !userData) return <Loader />;

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Page Header */}
        <motion.header
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-extrabold text-gray-900">My Account</h1>
          <p className="text-lg text-gray-500">Welcome, {userData.firstName}! Manage your account settings, data, and active subscriptions.</p>
        </motion.header>

        {/* --- Two-Column Layout --- */}
        <div className="flex flex-col lg:flex-row gap-8">

          {/* 1. Sidebar Navigation (Left Column) */}
          <motion.nav
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="w-full lg:w-72 flex-shrink-0 bg-white rounded-xl shadow-lg border border-gray-100 p-4 sticky top-4"
            style={{ height: 'fit-content' }}
          >
            <ul className="space-y-2">
              {sidebarItems.map((item) => (
                <li key={item.key}>
                  <button
                    onClick={() => setActiveSection(item.key)}
                    className={`
                      w-full flex items-center p-3 rounded-lg transition duration-150 text-left cursor-pointer
                      ${activeSection === item.key
                        ? 'bg-gradient-to-r from-orange-500 to-pink-500 text-white font-semibold shadow-md'
                        : 'text-gray-700 hover:bg-gray-100'}
                    `}
                  >
                    <span className="text-xl mr-3">{item.icon}</span>
                    <span className="text-sm">{item.title}</span>
                  </button>
                </li>
              ))}

              {/* Logout Button */}
              <li className="pt-4 border-t mt-4 border-gray-200">
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center p-3 rounded-lg transition duration-150 text-left text-red-500 hover:bg-red-50 hover:text-red-700"
                >
                  <span className="text-xl mr-3"><FaSignOutAlt /></span>
                  <span className="text-sm font-semibold">Log Out</span>
                </button>
              </li>

            </ul>
          </motion.nav>

          {/* 2. Content Area (Right Column) */}
          <main className="flex-grow min-h-[60vh] bg-white rounded-xl shadow-lg border border-gray-100 p-6 md:p-8 lg:p-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSection}
                variants={contentVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                transition={{ duration: 0.2 }}
                className="w-full"
              >
                {renderSection(activeSection)}
              </motion.div>
            </AnimatePresence>
          </main>
        </div>

      </div>
    </div>
  );
};

export default MyAccount;
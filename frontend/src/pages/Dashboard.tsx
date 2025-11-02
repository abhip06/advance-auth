import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, type Variants } from 'framer-motion';
import {
    FaUsers,
    FaChartLine,
    FaDollarSign,
    FaSignOutAlt,
    FaTachometerAlt // Dashboard Icon
} from 'react-icons/fa';
import { BsBoxes } from 'react-icons/bs'; // For Products/Plans
import { FaRegMessage } from "react-icons/fa6";
import axios from '../Api';


// --- Type Definitions ---
type SectionKey = 'overview' | 'analytics' | 'users' | 'revenue' | 'products' | 'messages';

interface SidebarItem {
    key: SectionKey;
    icon: React.ReactNode;
    title: string;
}

const sidebarItems: SidebarItem[] = [
    { key: 'overview', icon: <FaTachometerAlt />, title: 'Dashboard Overview' },
    { key: 'analytics', icon: <FaChartLine />, title: 'Deep Analytics' },
    { key: 'revenue', icon: <FaDollarSign />, title: 'Revenue & Billing' },
    { key: 'users', icon: <FaUsers />, title: 'Manage Users' },
    { key: 'products', icon: <BsBoxes />, title: 'Plans & Products' },
    { key: 'messages', icon: <FaRegMessage />, title: 'Support Messages' },
];

// --- Animation Variants ---
const contentVariants: Variants = {
    initial: { opacity: 0, y: 10 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -10 },
};

// --- Sub-Component: Stat Card ---
interface StatCardProps {
    title: string;
    value: string;
    icon: React.ReactNode;
    color: string; // Tailwind class for color (e.g., 'text-orange-600')
}

const StatCard: React.FC<StatCardProps> = ({ title, value, icon, color }) => (
    <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.3 }}
        className="bg-white p-6 rounded-xl shadow-lg flex items-center justify-between border-l-4 border-orange-500"
    >
        <div>
            <p className="text-sm font-medium text-gray-500">{title}</p>
            <h3 className="text-3xl font-bold text-gray-900 mt-1">{value}</h3>
        </div>
        <div className={`p-3 rounded-full bg-opacity-10 ${color.replace('text-', 'bg-')}`}>
            <span className={`h-8 w-8 ${color}`}>{icon}</span>
        </div>
    </motion.div>
);

// --- Content Sections (Rendered Components) ---

// 2. Dashboard Overview Component
const DashboardOverview: React.FC = () => {
    const [noOfUsers, setNoOfUsers] = useState(0);

    const fetchNumberOfUsers = async function () {
        try {
            const response = await axios.get("/api/v1/admin/users");

            if (response.data.statusCode === 200) {
                setNoOfUsers(response.data.data.length);
            }
        } catch (error) {
            console.log(error);
        }
    }

    useEffect(() => {
        fetchNumberOfUsers();
    }, []);

    return (
        <div className="space-y-8">

            {/* Key Metrics Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard
                    title="Total Users"
                    value={noOfUsers.toString()}
                    icon={<FaUsers />}
                    color="text-blue-500"
                />
                <StatCard
                    title="MRR"
                    value="₹2,45,000"
                    icon={<FaDollarSign />}
                    color="text-green-500"
                />
                <StatCard
                    title="Active Posts"
                    value="4,890"
                    icon={<FaChartLine />}
                    color="text-green-500"
                />
                <StatCard
                    title="Trial Signups"
                    value="215"
                    icon={<FaTachometerAlt />}
                    color="text-purple-500"
                />
            </div>

            {/* Charts & Activity */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-lg border border-gray-100 min-h-80">
                    <h3 className="text-xl font-semibold mb-4 text-gray-800">Monthly User Growth</h3>
                    <div className="h-64 flex items-center justify-center text-gray-400">
                        {/* Placeholder for Revenue Chart */}

                    </div>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
                    <h3 className="text-xl font-semibold mb-4 text-gray-800">Recent User Activity</h3>
                    <ul className="space-y-3 text-sm text-gray-700">
                        <li className="p-2 bg-gray-50 rounded">User A upgraded to Premium.</li>
                        <li className="p-2 bg-gray-50 rounded">User B created 10 posts.</li>
                        <li className="p-2 bg-gray-50 rounded">New user: Sneha Rao.</li>
                    </ul>
                </div>
            </div>
        </div>
    );
};

// 3. Placeholder Components
const DeepAnalytics: React.FC = () => (
    <div>
        <p className="text-gray-600">Detailed performance metrics, conversion funnels, and retention data.</p>
        <div className="bg-white p-8 rounded-xl shadow-lg mt-4 h-96 flex items-center justify-center">
            {/* Placeholder for complex charts */}

        </div>
    </div>
);

const ManageUsers: React.FC = () => (
    <div>
        <p className="text-gray-600">Search, filter, edit, and deactivate user accounts.</p>
        <div className="bg-white p-8 rounded-xl shadow-lg mt-4 h-96 flex items-center justify-center">
            {/* Placeholder for User Table */}

        </div>
    </div>
);

const RevenueBilling: React.FC = () => (
    <div>
        <p className="text-gray-600">Invoices, payment history, subscription management, and churn rate analysis.</p>
    </div>
);

// --- Content Renderer ---
const renderSection = (key: SectionKey) => {
    switch (key) {
        case 'overview':
            return <DashboardOverview />;
        case 'analytics':
            return <DeepAnalytics />;
        case 'users':
            return <ManageUsers />;
        case 'revenue':
            return <RevenueBilling />;
        case 'products':
            return <ManageUsers />; // Placeholder for Products
        case 'messages':
            return <ManageUsers />; // Placeholder for Messages
        default:
            return <DashboardOverview />;
    }
};


// --- Main Admin Dashboard Component ---
const Dashboard: React.FC = () => {
    const [activeSection, setActiveSection] = useState<SectionKey>('overview');

    return (
        <div className="flex min-h-screen bg-gray-100">

            {/* Fixed Sidebar Navigation */}
            <nav className="w-64 flex-shrink-0 bg-gray-900 text-white p-4 flex flex-col justify-between shadow-xl">
                <div>
                    {/* Logo/Title */}
                    <div className="text-xl font-medium text-white mb-8 py-2 border-b border-gray-700">
                        DASHBOARD
                    </div>

                    {/* Navigation Items */}
                    <ul className="space-y-2">
                        {sidebarItems.map((item) => (
                            <li key={item.key}>
                                <button
                                    onClick={() => setActiveSection(item.key)}
                                    className={`
                                        w-full flex items-center p-3 rounded-lg transition duration-200 text-left cursor-pointer
                                        ${activeSection === item.key
                                            ? 'bg-gradient-to-r from-orange-500 to-pink-500 text-white font-semibold shadow-md'
                                            : 'text-gray-300 hover:bg-gray-700 hover:text-white'}
                                    `}
                                >
                                    <span className="text-xl mr-3">{item.icon}</span>
                                    <span className="text-sm">{item.title}</span>
                                </button>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Footer/Logout */}
                <div className="mt-8">
                    <button
                        onClick={() => alert("Logging out...")}
                        className="w-full flex items-center p-3 rounded-lg transition duration-200 text-left text-red-400 hover:bg-gray-700 hover:text-red-300 cursor-pointer"
                    >
                        <span className="text-xl mr-3"><FaSignOutAlt /></span>
                        <span className="text-sm">Log Out</span>
                    </button>
                </div>
            </nav>

            {/* Main Content Area */}
            <main className="flex-grow p-8 overflow-y-auto">
                {/* Header/Breadcrumbs */}
                <header className="mb-8">
                    <h1 className="text-4xl font-extrabold text-gray-900 capitalize">
                        {sidebarItems.find((item) => item.key === activeSection)?.title}
                    </h1>
                </header>

                {/* Dynamic Content */}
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
    );
};

export default Dashboard;
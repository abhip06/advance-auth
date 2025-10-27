import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { VscAccount } from "react-icons/vsc";
import { FiShoppingBag } from "react-icons/fi";
import { CiLogout } from "react-icons/ci";
import type { IUserData } from "../types";
import { Link } from "react-router-dom";

interface ProfileDropdownProps {
  user: IUserData;
  isOpen: boolean;
  onClose: () => void;
  handleLogout: () => void;
}

const ProfileDropdown: React.FC<ProfileDropdownProps> = ({ user, isOpen, onClose, handleLogout }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.18 }}
          className="absolute right-0 mt-3 w-48 px-2 py-5 bg-white border border-gray-200 rounded-xl shadow-2xl z-50"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="p-3 text-sm font-semibold text-gray-800 border-gray-100">
            Hello, {user?.firstName || "User"}
          </div>
          <div className="w-full bg-gray-400 h-[1px]"></div>
          <Link
            to="/my-account"
            className="flex items-center gap-2 p-3 text-gray-700 hover:bg-orange-50 rounded-md"
            onClick={onClose}
          >
            <VscAccount className="w-4 h-4" /> My Account
          </Link>
          <Link
            to="/"
            className="flex items-center gap-2 p-3 text-gray-700 hover:bg-orange-50 rounded-md"
            onClick={onClose}
          >
            <FiShoppingBag className="w-4 h-4" /> My Orders
          </Link>
          <button onClick={handleLogout} className="flex items-center gap-2 w-full p-3 text-left text-gray-700 hover:bg-orange-50 rounded-md cursor-pointer">
            <CiLogout className="w-4 h-4" /> Sign Out
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ProfileDropdown;

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { NavLink } from "../types";
import { CiLogout } from "react-icons/ci";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

interface Props {
  isOpen: boolean;
  links: NavLink[];
  onClose: () => void;
  onLogout: () => void;
}

const MobileMenu: React.FC<Props> = ({ isOpen, links, onClose, onLogout }) => {

  const authStatus = useSelector((state: any) => state.auth.authStatus);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ x: "-100%" }}
          animate={{ x: 0 }}
          exit={{ x: "-100%" }}
          transition={{ type: "spring", stiffness: 90 }}
          className="fixed top-16 left-0 w-full h-[calc(100vh-64px)] bg-gradient-to-br from-gray-900/95 to-gray-800/95 backdrop-blur-md text-white p-6 z-50 md:hidden"
          onClick={onClose}
        >
          <div onClick={(e) => e.stopPropagation()} className="flex flex-col gap-5">
            {links.map(l => (
              <a key={l.title} href={l.href} onClick={onClose} className="text-xl py-2 border-b border-gray-700">
                {l.title}
              </a>
            ))}

            <div className="mt-6">
              {authStatus ? (
                <button onClick={onLogout} className="text-red-400 flex items-center gap-3">
                  <CiLogout /> Sign Out
                </button>
              ) : (
                <Link to="/sign-in" className="text-sm font-medium rounded-full bg-gradient-to-r from-orange-500 to-pink-500 text-white py-2 px-4 shadow-md">
                  Sign In
                </Link>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default MobileMenu;

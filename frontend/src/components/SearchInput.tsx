// src/components/SearchOverlay.tsx
import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { IoIosSearch, IoMdClose } from "react-icons/io";

interface SearchOverlayProps {
  isOpen: boolean;
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

const SearchInput: React.FC<SearchOverlayProps> = ({ isOpen, setIsOpen }) => {
  // Lock scroll when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // Close on Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    if (isOpen) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, setIsOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="search-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/65"
          onClick={() => setIsOpen(false)}
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="w-11/12 sm:w-3/4 md:w-2/3 lg:w-1/2 bg-white/90 backdrop-blur-xl border border-white/30 rounded-2xl shadow-2xl p-3 flex items-center gap-3"
          >
            <IoIosSearch className="text-orange-600 w-6 h-6 ml-2" />
            <input
              type="text"
              placeholder="Search anything..."
              autoFocus
              className="flex-1 bg-transparent outline-none text-gray-800 text-lg px-2 placeholder:text-gray-400"
            />
            <button
              onClick={() => setIsOpen(false)}
              className="p-2 rounded-full hover:bg-orange-100 transition cursor-pointer"
            >
              <IoMdClose className="text-orange-600 w-6 h-6" />
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SearchInput;

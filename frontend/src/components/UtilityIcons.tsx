import React from "react";
import { IoIosSearch } from "react-icons/io";
import ProfileDropdown from "./ProfileDropdown";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

interface UtilityIconsProps {
  isProfileOpen: boolean;
  setIsProfileOpen: React.Dispatch<React.SetStateAction<boolean>>;
  isSearchOpen: boolean;
  setIsSearchOpen: React.Dispatch<React.SetStateAction<boolean>>;
  handleLogout: () => void;
}

const UtilityIcons: React.FC<UtilityIconsProps> = ({ isProfileOpen, setIsProfileOpen, isSearchOpen, setIsSearchOpen, handleLogout }) => {
  const {authStatus, userData} = useSelector((state: any)=> state.auth);

  return (
    <div className="flex items-center gap-4 relative">
      <button
        aria-label="Open search"
        onClick={() => setIsSearchOpen(!isSearchOpen)}
        className="p-2 text-gray-800 hover:text-orange-500 rounded-md cursor-pointer"
      >
        <IoIosSearch className="w-6 h-6" />
      </button>

      {authStatus ? (
        <div className="relative">
          <button
            onClick={() => setIsProfileOpen(prev => !prev)}
            className="w-10 h-10 rounded-full bg-gradient-to-r from-orange-500 to-pink-500 text-white flex items-center justify-center font-semibold cursor-pointer"
          >
            {userData.firstName?.charAt(0)}{userData.lastName?.charAt(0)}
          </button>

          {/* The dropdown itself is a separate component */}
          <ProfileDropdown user={userData} isOpen={isProfileOpen} onClose={() => setIsProfileOpen(false)} handleLogout={handleLogout} />
        </div>
      ) : (
        <Link to="/sign-in" className="text-sm font-medium rounded-full bg-gradient-to-r from-orange-500 to-pink-500 text-white py-2 px-4 shadow-md">
          Sign In
        </Link>
      )}
    </div>
  );
};

export default UtilityIcons;

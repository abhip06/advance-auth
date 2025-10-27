// src/components/Navbar.tsx
import React, { useState, useEffect } from "react";
import { RiMenu3Fill } from "react-icons/ri";
import { IoMdClose } from "react-icons/io";
import { IoIosSearch } from "react-icons/io";

import NavLinks from "./NavLinks";
import UtilityIcons from "./UtilityIcons";
import SearchInput from "./SearchInput";
import MobileMenu from "./MobileMenu";
import Logo from "./Logo";
import { useDispatch } from "react-redux";
import axios from "../Api";
import { logout } from "../features/authSlice";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // lock background scroll when mobile menu open
  useEffect(() => {
    if (isMenuOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  const handleLogout = async () => {
    setIsMenuOpen(false);
    setIsProfileOpen(false);

    try{
      const response = await axios.post(
        "/api/v1/auth/logout",
        {},
        {
          headers: { "Content-Type": "application/json" },
        }
      );

      if(response.data.statusCode === 200){
        dispatch(logout());
        toast.success(response.data.message);
        navigate("/sign-in");
      }
    } catch(error: any){
      toast.error(error.response.data.message);
    }
  };

  return (
    <>
      <nav className="sticky top-0 z-50 bg-white/20 backdrop-blur-lg border-b border-white/30 shadow-lg">
        <div className="max-w-[1400px] mx-auto h-16 px-5 md:px-10 flex items-center">
          {/* left: logo (flex 1) */}
          <div className="flex items-center flex-1">
            <Logo />
          </div>

          {/* center: nav links (absolute center on md+) */}
          <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2">
            <NavLinks />
          </div>

          {/* right: utilities (flex 1, justify-end) */}
          <div className="flex items-center justify-end flex-1 gap-3">
            {/* Search icon: visible on mobile and desktop */}
            <button
              aria-label="Search"
              onClick={() => setIsSearchOpen(true)}
              className="mr-2 text-gray-800 hover:text-orange-500 rounded-full transition block md:hidden"
            >
              <IoIosSearch className="w-6 h-6" />
            </button>

            {/* UtilityIcons */}
            <div className="hidden md:block">
              <UtilityIcons
                isProfileOpen={isProfileOpen}
                setIsProfileOpen={setIsProfileOpen}
                isSearchOpen={isSearchOpen}
                setIsSearchOpen={setIsSearchOpen}
                handleLogout={handleLogout}
              />
            </div>

            {/* On mobile */}
            <div className="md:hidden flex items-center">
              <button
                className="text-gray-800 hover:text-orange-500"
                onClick={() => setIsMenuOpen((p) => !p)}
                aria-label="Menu"
              >
                {isMenuOpen ? (
                  <IoMdClose className="w-6 h-6" />
                ) : (
                  <RiMenu3Fill className="w-6 h-6" />
                )}
              </button>
            </div>
          </div>

        </div>
      </nav>

      {/* Mobile Menu (animated) - uses your MobileMenu component */}
      <MobileMenu
        isOpen={isMenuOpen}
        links={[
          { title: "Products", href: "/" },
          { title: "Pricing", href: "/pricing" },
          { title: "About Us", href: "/about" },
        ]}
        onClose={() => setIsMenuOpen(false)}
        onLogout={handleLogout}
      />

      {/* Fullscreen Search Overlay */}
      <SearchInput isOpen={isSearchOpen} setIsOpen={setIsSearchOpen} />
    </>
  );
};

export default Navbar;

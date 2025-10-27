// src/components/NavLinks.tsx
import React from "react";
import { Link } from "react-router-dom";

interface NavLink {
  title: string;
  link: string;
}

const NAV_LINKS: NavLink[] = [
  { title: "Products", link: "/" },
  { title: "Pricing", link: "/pricing" },
  { title: "About Us", link: "/about" },
];

const NavLinks: React.FC = () => {
  return (
    <nav className="hidden md:flex items-center gap-8 lg:gap-12">
      {NAV_LINKS.map((link) => (
        <Link
          key={link.title}
          to={link.link}
          className="text-gray-700 font-medium text-base hover:text-orange-600 transition-colors duration-200"
        >
          {link.title}
        </Link>
      ))}
    </nav>
  );
};

export default NavLinks;

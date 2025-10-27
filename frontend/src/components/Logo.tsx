import React from "react";
import { FiShoppingBag } from "react-icons/fi";
import { Link } from "react-router-dom";

const Logo: React.FC = () => (
  <Link to="/" className="flex items-center gap-2 cursor-pointer select-none">
    <FiShoppingBag className="text-orange-500 w-7 h-7" />
    <div className="text-2xl font-extrabold tracking-wider">
      <span className="text-orange-600">AI</span>
      <span className="text-gray-900">HUB</span>
    </div>
  </Link>
);

export default Logo;

import { Link } from "react-router-dom";
import { FiShoppingBag } from "react-icons/fi";
import { FaInstagram, FaXTwitter, FaGithub, FaLinkedin } from "react-icons/fa6";

const Footer = () => {
  return (
    <footer className="relative bottom-0 overflow-hidden bg-white text-gray-800">
      {/* Floating gradient circles */}
      <div className="absolute -top-20 -left-20 w-72 h-72 bg-pink-200 rounded-full mix-blend-multiply filter blur-3xl opacity-60 animate-pulse"></div>
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-orange-200 rounded-full mix-blend-multiply filter blur-3xl opacity-60 animate-pulse animation-delay-2000"></div>

      <div className="relative z-10 px-6 md:px-12 lg:px-20 xl:px-40 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-2 mb-4 group">
              <FiShoppingBag className="text-3xl text-orange-500 group-hover:rotate-12 transition-transform" />
              <span className="text-2xl font-semibold">
                <span className="text-orange-500">AI</span>
                <span className="text-gray-900">HUB</span>
              </span>
            </Link>
            <p className="text-gray-600 mb-6">
              Ultimate online destination for shopping trends and exclusive collections.
            </p>
            <div className="flex gap-4">
              <a href="https://www.linkedin.com/in/abhinav-patel-38480b254/" className="p-2 rounded-full bg-white shadow hover:bg-orange-500 hover:text-white transition-all duration-300"><FaLinkedin /></a>
              <a href="https://github.com/abhip06" className="p-2 rounded-full bg-white shadow hover:bg-orange-500 hover:text-white transition-all duration-300"><FaGithub /></a>
              <a href="https://x.com/abhip006" className="p-2 rounded-full bg-white shadow hover:bg-orange-500 hover:text-white transition-all duration-300"><FaXTwitter /></a>
              <a href="https://instagram.com/abhi.p9" className="p-2 rounded-full bg-white shadow hover:bg-orange-500 hover:text-white transition-all duration-300"><FaInstagram /></a>
            </div>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-semibold text-lg mb-4 text-gray-900">Company</h3>
            <ul className="space-y-2 text-gray-600">
              <li><Link to="/" className="hover:text-orange-500 transition-colors">About Us</Link></li>
              <li><Link to="/" className="hover:text-orange-500 transition-colors">Blog</Link></li>
              <li><Link to="/" className="hover:text-orange-500 transition-colors">Affiliates</Link></li>
              <li><Link to="/" className="hover:text-orange-500 transition-colors">Careers</Link></li>
              <li><Link to="/" className="hover:text-orange-500 transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Shop */}
          <div>
            <h3 className="font-semibold text-lg mb-4 text-gray-900">Shop</h3>
            <ul className="space-y-2 text-gray-600">
              <li><Link to="/" className="hover:text-orange-500 transition-colors">New Arrivals</Link></li>
              <li><Link to="/" className="hover:text-orange-500 transition-colors">All Products</Link></li>
              <li><Link to="/" className="hover:text-orange-500 transition-colors">Women</Link></li>
              <li><Link to="/" className="hover:text-orange-500 transition-colors">Men</Link></li>
              <li><Link to="/" className="hover:text-orange-500 transition-colors">Accessories</Link></li>
            </ul>
          </div>

          {/* Subscribe */}
          <div>
            <h3 className="font-semibold text-lg mb-4 text-gray-900">Stay Updated</h3>
            <p className="text-gray-600 mb-4">
              Get the latest updates on new products, offers, and trends.
            </p>
            <form className="flex flex-row items-center">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 px-4 py-3 rounded-tl-full rounded-bl-full border border-gray-300 focus:ring-2 focus:ring-orange-400 outline-none w-full"
              />
              <button
                type="submit"
                className="px-5 py-3 bg-orange-500 text-white rounded-tr-full rounded-br-full hover:bg-orange-600 transition-colors"
              >
                Join
              </button>
            </form>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-200 my-12"></div>

        {/* Bottom */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-gray-600">
          <p className="text-sm">
            © {new Date().getFullYear()} <span className="font-semibold text-gray-800">AIHub</span>. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm">
            <p>🌍 India | English</p>
            <p>💰 ₹ Indian Rupees</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

// Components/Navbar/Navbar.jsx (Before Login)
import { useState } from "react";
import { NavLink } from "react-router-dom";
import {
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
  FaBars,
  FaTimes,
} from "react-icons/fa";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinkClass = ({ isActive }) =>
    isActive
      ? "block px-3 py-2 bg-blue-600 text-white rounded"
      : "block px-3 py-2 hover:text-blue-600";

  return (
    <nav className="w-full bg-gray-100 border-b border-gray-300">
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-12">
        <div className="flex items-center">
          <button
            onClick={() => setIsMenuOpen((prev) => !prev)}
            className="md:hidden text-gray-700 text-lg"
          >
            {isMenuOpen ? <FaTimes /> : <FaBars />}
          </button>

          <ul className="hidden md:flex items-center text-sm font-medium text-gray-800 space-x-2 ml-4">
            <li>
              <NavLink to="/" className={navLinkClass}>
                Home
              </NavLink>
            </li>
            <li>
              <NavLink to="/about" className={navLinkClass}>
                About
              </NavLink>
            </li>
            <li>
              <NavLink to="/services" className={navLinkClass}>
                Services
              </NavLink>
            </li>
            <li>
              <NavLink to="/contact" className={navLinkClass}>
                Contact
              </NavLink>
            </li>
          </ul>
        </div>

        <div className="hidden md:flex items-center space-x-4 text-gray-700 text-sm">
          <span>+91 9876543210</span>
          <FaFacebookF />
          <FaTwitter />
          <FaLinkedinIn />
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-300 px-4 py-3">
          <ul className="space-y-1 text-sm font-medium text-gray-800">
            <li>
              <NavLink to="/" className={navLinkClass} onClick={() => setIsMenuOpen(false)}>
                Home
              </NavLink>
            </li>
            <li>
              <NavLink to="/about" className={navLinkClass} onClick={() => setIsMenuOpen(false)}>
                About
              </NavLink>
            </li>
            <li>
              <NavLink to="/services" className={navLinkClass} onClick={() => setIsMenuOpen(false)}>
                Services
              </NavLink>
            </li>
            <li>
              <NavLink to="/contact" className={navLinkClass} onClick={() => setIsMenuOpen(false)}>
                Contact
              </NavLink>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;

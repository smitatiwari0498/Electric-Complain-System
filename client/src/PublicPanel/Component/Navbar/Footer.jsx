// Footer.jsx
import React from "react";
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaEnvelope, FaPhone } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-200 py-10">
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* About Section */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Electric Department</h3>
          <p className="text-sm">
            Our department manages electricity complaints efficiently. 
            Report issues, track resolutions, and stay connected for smooth service.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Quick Links</h3>
          <ul className="text-sm space-y-2">
            <li><a href="#" className="hover:underline">Home</a></li>
            <li><a href="#" className="hover:underline">Register Complaint</a></li>
            <li><a href="#" className="hover:underline">My Complaints</a></li>
            <li><a href="#" className="hover:underline">Track Complaint</a></li>
            <li><a href="#" className="hover:underline">Contact Support</a></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Contact</h3>
          <p className="flex items-center text-sm gap-2"><FaEnvelope /> support@electricdept.com</p>
          <p className="flex items-center text-sm gap-2"><FaPhone /> +91 1800 123 456</p>
          <div className="flex space-x-3 mt-4">
            <a href="#" className="hover:text-blue-500"><FaFacebookF /></a>
            <a href="#" className="hover:text-blue-400"><FaTwitter /></a>
            <a href="#" className="hover:text-blue-700"><FaLinkedinIn /></a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="mt-8 border-t border-gray-700 pt-4 text-center text-sm text-gray-400">
        &copy; {new Date().getFullYear()} Electric Department Complaint System. All rights reserved.<br/>
        This is an official government contact portal. Please provide accurate details for timely assistance.
      </div>
    </footer>
  );
};

export default Footer;

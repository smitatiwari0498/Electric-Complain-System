import React from "react";
import { FaArrowRight } from "react-icons/fa";
import { Link } from "react-router-dom";

const HomeWelcomeSection = () => {
  return (
    <section className="bg-linear-to-r  py-20 bg-[#f5edf0]">
      <div className="max-w-6xl mx-auto px-6 md:flex md:items-center md:justify-between md:gap-10">
        {/* Text Content */}
        <div className="md:w-1/2 mb-10 md:mb-0">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6">
            Complaint Management System
          </h1>
          <p className="text-gray-700 text-sm md:text-md mb-8 leading-relaxed">
            A Complaint Management System helps organizations receive, track,
            and resolve customer issues in a structured way. Customers can
            easily submit complaints through mobile, web, or email. Each
            complaint is logged into a central dashboard where support teams
            review, assign, and work on it. The system keeps the customer
            informed with status updates and ensures faster, transparent, and
            efficient resolution.
          </p>
          <Link to={"/userAdminLogin"}>
            <button className="flex items-center bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition">
            Submit a Complaint
            <FaArrowRight className="ml-3" />
          </button>
          </Link>
        </div>

        {/* Illustration / Image */}
        <div className="md:w-1/2 flex justify-center hidden md:flex">
          <img
            src="/banner3.png"
            alt="Report Issue Illustration"
            className="w-[250px] md:w-full max-w-md md:max-w-lg h-auto"
          />
        </div>
      </div>
    </section>
  );
};

export default HomeWelcomeSection;

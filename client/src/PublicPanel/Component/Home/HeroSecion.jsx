import React from "react";

const HeroSection = () => {
  return (
    <section className="relative w-full bg-[#FFF6EE] overflow-hidden  h-120">
      <div className="max-w-7xl mx-auto px-6 py-20 flex items-center">
        
        {/* LEFT CONTENT */}
        <div className="w-full lg:w-1/2">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
            Welcome to the <br />
            Complaint Management System
          </h1>

          <p className="mt-4 text-base sm:text-lg text-gray-600 max-w-md">
            Efficiently manage and track complaints with ease.
          </p>
        </div>
      </div>

      {/* RIGHT ILLUSTRATION (DESKTOP ONLY) */}
      <div className="hidden lg:flex absolute top-0 right-0 h-full w-1/2 items-center justify-center">
        <img
          src="/banner1.png"
          alt="Complaint Management Illustration"
          className="max-w-full h-auto"
        />
      </div>
    </section>
  );
};

export default HeroSection;




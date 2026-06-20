import React from "react";

const MidNavbar = () => {
  return (
    <section
      className="relative w-full h-30 sm:h-32 md:h-36 bg-center bg-no-repeat shadow"
      style={{
        backgroundImage: "url('bg-1.png')",
        backgroundSize: "100% 140%",
      }}
    >
      <div className="absolute inset-0" />

      <div className="relative z-10 h-full max-w-6xl mx-auto px-4 sm:px-6 flex items-center">
        <div className="flex gap-3 sm:gap-4 max-w-xl items-start mt-3">
          <div className="w-10 h-10 p-4 sm:w-12 sm:h-12 rounded-full bg-yellow-400 text-blue-900 flex items-center justify-center font-bold text-sm sm:text-base shrink-0">
            ECO
          </div>

          <div>
            <h1 className="text-xl sm:text-2xl md:text-3xl font-bold leading-snug mb-1 sm:mb-2 text-blue-900">
              Electric Complaint System
            </h1>

            <p className="text-xs sm:text-sm leading-relaxed text-blue-900">
              Report electricity issues and track complaints with your local
              electricity department.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MidNavbar;

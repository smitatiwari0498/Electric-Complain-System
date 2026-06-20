import React from "react";
import {
  FiBarChart2,
  FiCheckCircle,
  FiClock,
  FiAlertCircle,
  FiXCircle,
} from "react-icons/fi";

const StatCards = ({ counts }) => {
  // Aapke 5 labels ko yahan map kiya gaya hai
  const cardList = [
    {
      title: "Total",
      value: counts.total,
      subtitle: "Total Complaints",
      Icon: FiBarChart2,
      color: "#2563EB", // bg-blue-600
    },
    {
      title: "Pending",
      value: counts.pending,
      subtitle: "Awaiting Action",
      Icon: FiAlertCircle,
      color: "#EAB308", // bg-yellow-500
    },
    {
      title: "In Progress",
      value: counts.progress,
      subtitle: "Under Review",
      Icon: FiClock,
      color: "#60A5FA", // bg-blue-400
    },
    {
      title: "Resolved",
      value: counts.resolved,
      subtitle: "Successfully Fixed",
      Icon: FiCheckCircle,
      color: "#22C55E", // bg-green-500
    },
    {
      title: "Rejected",
      value: counts.rejected,
      subtitle: "Closed/Declined",
      Icon: FiXCircle,
      color: "#EF4444", // bg-red-500
    },
  ];

  return (
    // Responsive grid: Mobile pe 1/2, Tablet pe 3, Desktop pe 5 cards
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
      {cardList.map((card) => {
        const IconComponent = card.Icon;

        return (
          <div
            key={card.title}
            className="relative bg-white rounded-2xl p-5 shadow-sm border border-gray-100 overflow-hidden group hover:shadow-md transition-all duration-300"
          >
            {/* Content Layer */}
            <div className="flex justify-between items-start relative z-10">
              <div>
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-tight">
                  {card.title}
                </p>

                <h2 className="text-3xl font-bold text-gray-900 mt-1">
                  {card.value}
                </h2>

                <p className="text-[10px] text-gray-400 mt-1 font-medium">
                  {card.subtitle}
                </p>
              </div>

              {/* Icon Circle */}
              <div
                className="w-11 h-11 flex items-center justify-center rounded-xl shadow-inner"
                style={{ backgroundColor: `${card.color}15` }} // 15% opacity background
              >
                <IconComponent size={20} style={{ color: card.color }} />
              </div>
            </div>

            {/* Smooth Wave Effect at Bottom */}
            <div className="absolute bottom-0 left-0 w-full h-12 overflow-hidden pointer-events-none">
              <svg
                viewBox="0 0 1440 120"
                className="w-full h-full transform translate-y-4 group-hover:translate-y-2 transition-transform duration-500"
                preserveAspectRatio="none"
              >
                <path
                  d="M0,80 C240,120 480,40 720,70 C960,100 1200,30 1440,60 L1440,120 L0,120 Z"
                  fill={card.color}
                  opacity="0.12"
                />
              </svg>
            </div>

            {/* Top Indicator Line */}
            <div 
              className="absolute top-0 left-0 w-full h-1.5"
              style={{ backgroundColor: card.color }}
            />
          </div>
        );
      })}
    </div>
  );
};

export default StatCards;
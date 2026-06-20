import React from "react";
import { FiBarChart2, FiCheckCircle, FiClock, FiAlertCircle } from "react-icons/fi";

const StatCards = ({ stats }) => {
  const cards = [
    {
      label: "Total Complain",
      value: stats.total,
      sub: "No. Of Complain",
      Icon: FiBarChart2,
      color: "#3B82F6",
    },
    {
      label: "Resolved",
      value: stats.resolve,
      sub: "No. Of Complain",
      Icon: FiCheckCircle,
      color: "#22C55E",
    },
    {
      label: "Process",
      value: stats.process,
      sub: "No. Of Complain",
      Icon: FiClock,
      color: "#F59E0B",
    },
    {
      label: "Pending",
      value: stats.pending + stats.rejected,
      sub: "No. Of Complain",
      Icon: FiAlertCircle,
      color: "#EF4444",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-4 shadow-xl p-4 rounded-xl">
      {cards.map((card) => {
        const Icon = card.Icon;

        return (
          <div
            key={card.label}
            className="relative overflow-hidden bg-white border-2 rounded-xl p-5 shadow-sm"
            style={{ borderColor: card.color }}
          >
            <div className="flex items-start justify-between relative z-10">
              <div>
                <p className="text-sm font-semibold text-gray-700">
                  {card.label}
                </p>

                <p className="text-3xl font-bold text-gray-900 mt-1">
                  {card.value}
                </p>

                <p className="text-xs text-gray-400 mt-1">{card.sub}</p>
              </div>

              <div
                className="flex items-center justify-center w-12 h-12 rounded-full"
                style={{ backgroundColor: card.color }}
              >
                <Icon size={20} className="text-white" />
              </div>
            </div>

            {/* Wave Bottom */}
            <svg
              className="absolute bottom-0 left-0 w-full"
              viewBox="0 0 500 80"
              preserveAspectRatio="none"
            >
              <path
                d="M0,40 C150,80 350,0 500,40 L500,80 L0,80 Z"
                fill={card.color}
                opacity="0.25"
              />
            </svg>
          </div>
        );
      })}
    </div>
  );
};

export default StatCards;
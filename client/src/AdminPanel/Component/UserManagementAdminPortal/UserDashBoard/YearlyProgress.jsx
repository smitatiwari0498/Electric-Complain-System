import React from "react";

const YearlyProgress = ({ stats = {} }) => {
  const {
    total = 0,
    pending = 0,
    resolve = 0,
    process = 0,
    rejected = 0,
  } = stats;

  const radius = 65;
  const circumference = 2 * Math.PI * radius;

  const segments = [
    { value: resolve, color: "#22C55E", label: "Resolved" },
    { value: pending, color: "#F59E0B", label: "Pending" },
    { value: rejected, color: "#EF4444", label: "Rejected" },
    { value: process, color: "#3B82F6", label: "In Progress" },
  ];

  let accumulated = 0;

  return (
    <div className="flex flex-col items-center h-full p-7 bg-white border border-gray-50 shadow-xl rounded-4xl">
      <h3 className="w-full mb-6 text-center font-bold text-gray-800 text-2xl">
        Yearly<br/> Complaints Overview
      </h3>

      <div className="relative">
        <svg className="w-44 h-44 -rotate-90">
          <circle
            cx="88"
            cy="88"
            r={radius}
            stroke="darkgray"
            strokeWidth="14"
            fill="transparent"
          />

          {segments.map((segment, index) => {
            const segmentPercent = total
              ? (segment.value / total) * 100
              : 0;

            const segmentLength =
              (segmentPercent / 100) * circumference;

            const dashOffset =
              circumference -
              (accumulated / 100) * circumference;

            accumulated += segmentPercent;

            return (
              <circle
                key={index}
                cx="88"
                cy="88"
                r={radius}
                stroke={segment.color}
                strokeWidth="14"
                fill="transparent"
                strokeDasharray={`${segmentLength} ${
                  circumference - segmentLength
                }`}
                strokeDashoffset={dashOffset}
                strokeLinecap="round"
              />
            );
          })}
        </svg>

        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-3xl font-black text-gray-800">
            {total}
          </span>
          <p className="text-[9px] font-bold tracking-widest text-gray-500 uppercase">
            Total Complaints
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-x-6 gap-y-2 mt-6 text-xs font-semibold text-gray-600">
        {segments.map((item, index) => (
          <div key={index} className="flex items-center gap-2">
            <span
              className="w-2.5 h-2.5 rounded-full"
              style={{ backgroundColor: item.color }}
            />
            {item.label} ({item.value})
          </div>
        ))}
      </div>
    </div>
  );
};

export default YearlyProgress;
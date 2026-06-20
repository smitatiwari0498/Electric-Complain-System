import React from "react";

const ProgressSection = ({ stats }) => {
  const getPercentage = (value) =>
    stats.total > 0 ? Math.round((value / stats.total) * 100) : 0;

 

  return (
    <div className="h-full p-6 bg-white border border-gray-100 shadow-lg rounded-2xl">
      <div className="flex items-center justify-between mb-8">
        <h3 className="text-lg font-bold text-gray-800">In Progress</h3>

        
      </div>

      <div className="space-y-6">
        <ProgressBar
          label="Resolved Complaints"
          percent={getPercentage(stats.resolve)}
          color="bg-green-500"
        />

        <ProgressBar
          label="In Process Complaints"
          percent={getPercentage(stats.process)}
          color="bg-yellow-500"
        />

        <ProgressBar
          label="Pending Complaints"
          percent={getPercentage(stats.pending)}
          color="bg-red-500"
        />
      </div>
    </div>
  );
};

const ProgressBar = ({ label, percent, color }) => {
  return (
    <div>
      <div className="flex items-center justify-between mb-2 text-xs">
        <span className="font-semibold text-gray-500">{label}</span>
        <span className="font-bold text-blue-600">{percent}%</span>
      </div>

      <div className="w-full h-2.5 bg-gray-100 rounded-full">
        <div
          className={`${color} h-2.5 rounded-full transition-all duration-700`}
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
};

export default ProgressSection;
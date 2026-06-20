import { BsGraphUp, BsChevronDown, BsArrowUpRight } from "react-icons/bs"; // Added BsChevronDown
import { MdPieChart } from "react-icons/md";
import { useState } from "react";

const ChartsSection = ({ progress, weekly, categories }) => {
  const [filter, setFilter] = useState("week");

  const weeklyDataMap = {
    week: weekly,
    month: [20, 40, 60, 30, 80, 50, 70],
    year: [50, 70, 40, 90, 60, 80, 100],
  };

  const safeWeekly = weeklyDataMap[filter]?.length
    ? weeklyDataMap[filter]
    : [10, 20, 30, 40, 50, 60, 70];

  const maxValue = Math.max(...safeWeekly);
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
      {/* ================= Daily Progress ================= */}
      <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-between">
        <div>
          <h3 className="font-semibold text-gray-800 text-lg">
            Daily Progress
          </h3>
          <p className="text-sm text-gray-400 mb-6">Today's target progress</p>
        </div>

        <div className="relative w-40 h-40 mx-auto">
          <svg
            className="transform -rotate-90 w-full h-full"
            viewBox="0 0 176 176"
          >
            <circle
              cx="88"
              cy="88"
              r="75"
              stroke="#E5E7EB"
              strokeWidth="12"
              fill="none"
            />
            <circle
              cx="88"
              cy="88"
              r="75"
              stroke="#2563EB"
              strokeWidth="12"
              fill="none"
              strokeDasharray={471}
              strokeDashoffset={471 - (471 * progress.percentage) / 100}
              strokeLinecap="round"
              className="transition-all duration-1000 ease-out"
            />
          </svg>

          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-3xl font-bold text-gray-800">
              {progress.percentage}%
            </span>
            <span className="text-[10px] text-gray-500 uppercase tracking-wider font-medium">
              {progress.completed} / {progress.total} Tasks
            </span>
          </div>
        </div>

        <div className="mt-6 bg-blue-50 text-blue-600 text-xs p-3 rounded-lg flex items-center gap-2 font-medium">
          <BsGraphUp className="shrink-0" />
          You are on track to meet today's target!
        </div>
      </div>

      {/* ================= Weekly Trends ================= */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-[#E0E8F2]">
        <div className="flex justify-between items-center mb-1">
          <h3 className="font-semibold text-lg text-[#0F294D]">
            Weekly Trends
          </h3>

          <div className="relative">
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="appearance-none text-xs bg-[#EDF2FC] text-[#1A67F0] pl-3 pr-8 py-1.5 rounded-full outline-none cursor-pointer font-semibold border-none"
            >
              <option value="week">This Week</option>
              <option value="month">This Month</option>
              <option value="year">This Year</option>
            </select>
            <BsChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-[#1A67F0] pointer-events-none" />
          </div>
        </div>
        <p className="text-sm text-[#7D8FA9] mb-6">
          Tasks handled this {filter}
        </p>

        <div className="flex items-end justify-between h-48 px-1">
          {safeWeekly.map((value, index) => {
            const height = (value / maxValue) * 100;
            return (
              <div
                key={index}
                className="flex flex-col items-center gap-2 group h-full justify-end flex-1"
              >
                <div className="opacity-0 group-hover:opacity-100 text-[10px] font-bold text-white bg-gray-800 px-1.5 py-0.5 rounded transition-opacity duration-200 mb-1">
                  {value}
                </div>
                <div
                  className="w-3/5 max-w-5 bg-[#1A67F0] rounded-t-sm transition-all duration-500 ease-out group-hover:bg-[#0D4CBF] relative"
                  style={{ height: `${height}%` }}
                />
                <span className="text-[10px] text-[#7D8FA9] font-bold uppercase">
                  {days[index]}
                </span>
              </div>
            );
          })}

          
        </div>

        <div className="mt-12 bg-indigo-50 text-indigo-600 text-xs p-3 rounded-lg flex items-center gap-2 font-medium">
            <BsArrowUpRight className="shrink-0 text-sm" />
            <span>
              Peak activity reached on{" "}
              <strong>{days[safeWeekly.indexOf(maxValue)]}</strong> with{" "}
              {maxValue} tasks.
            </span>
          </div>
      </div>

      {/* ================= Category Split ================= */}
      <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
        <h3 className="font-semibold text-gray-800 text-lg">Category Split</h3>
        <p className="text-sm text-gray-400 mb-6">Distribution by category</p>

        <div className="flex items-center justify-center mb-6">
          <div
            className="w-36 h-36 rounded-full shadow-inner border-4 border-white"
            style={{
              background: `conic-gradient(
                #2563EB 0% 40%,
                #16A34A 40% 65%,
                #F59E0B 65% 85%,
                #7C3AED 85% 100%
              )`,
            }}
          />
        </div>

        <div className="grid grid-cols-2 gap-3 text-xs">
          {categories.map((item, index) => (
            <div
              key={index}
              className="flex items-center gap-2 bg-gray-50 p-2 rounded-lg"
            >
              <span
                className={`w-2 h-2 rounded-full shrink-0 ${
                  item.color === "blue"
                    ? "bg-blue-600"
                    : item.color === "green"
                      ? "bg-green-600"
                      : item.color === "yellow"
                        ? "bg-yellow-500"
                        : "bg-purple-600"
                }`}
              />
              <span className="text-gray-600 font-medium truncate">
                {item.name}
              </span>
              <span className="text-gray-900 font-bold ml-auto">
                {item.value}%
              </span>
            </div>
          ))}
        </div>

        <div className="mt-5 bg-blue-50 text-blue-600 text-xs p-3 rounded-lg flex items-center gap-2 font-medium">
          <MdPieChart className="shrink-0" />
          Maintenance tasks are highest
        </div>
      </div>
    </div>
  );
};

export default ChartsSection;

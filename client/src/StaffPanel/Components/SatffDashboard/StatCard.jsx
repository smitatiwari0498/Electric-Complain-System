// ================= components/StatCard.jsx =================
import { FaChevronRight } from "react-icons/fa";

const StatCard = ({ title, value, type, config }) => {
  const item = config[type];

  return (
    <div className="bg-white p-4 rounded-xl shadow flex items-center justify-between">
      {/* Left */}
      <div className="flex items-center gap-3">
        <div className={`p-3 rounded-lg  text-xl ${item.bg} ${item.text}`}>
          {item.icon}
        </div>

        <div>
          <p className="text-sm text-gray-500">{title}</p>
          <h2 className={`text-xl font-bold ${item.text}`}>
            {value}
          </h2>
          <p className="text-xs text-gray-400">{item.sub}</p>
        </div>
      </div>

      {/* Right Arrow */}
      <div className="text-gray-400 bg-gray-100 p-1 rounded-full">
        <FaChevronRight className="text-xs"/>
      </div>
    </div>
  );
};

export default StatCard;
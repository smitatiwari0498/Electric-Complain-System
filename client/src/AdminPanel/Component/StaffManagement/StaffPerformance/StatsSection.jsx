import { TrendingUp, UserCheck, Award } from "lucide-react";

const StatCard = ({ label, value, icon, color }) => {
  const colorTheme = {
    blue: "bg-blue-50 text-blue-600",
    green: "bg-green-50 text-green-600",
    purple: "bg-purple-50 text-purple-600",
  };

  return (
    <div className="min-w-[220px] md:min-w-0 bg-white p-4 sm:p-5 lg:p-6 rounded-3xl border border-gray-100 flex items-center gap-3 sm:gap-4 lg:gap-5 shadow-sm">
      <div className={`p-3 sm:p-3.5 lg:p-4 rounded-2xl ${colorTheme[color]}`}>
        {icon}
      </div>

      <div>
        <p className="text-[9px] sm:text-[10px] font-black text-gray-400 uppercase">
          {label}
        </p>
        <h3 className="text-lg sm:text-xl lg:text-2xl font-black text-gray-900">
          {value}
        </h3>
      </div>
    </div>
  );
};

const StatsSection = ({ totalCount, activeCount }) => {
  const performanceAvg =
    totalCount > 0
      ? Math.round((activeCount / totalCount) * 100)
      : 0;

  return (
    <div className="flex md:grid md:grid-cols-3 gap-4 sm:gap-5 lg:gap-6 overflow-x-auto md:overflow-visible pb-2 md:pb-0">
      <StatCard
        label="Total Workforce"
        value={totalCount}
        icon={<TrendingUp size={18} />}
        color="blue"
      />

      <StatCard
        label="Active Now"
        value={activeCount}
        icon={<UserCheck size={18} />}
        color="green"
      />

      <StatCard
        label="Performance Avg"
        value={`${performanceAvg}%`}
        icon={<Award size={18} />}
        color="purple"
      />
    </div>
  );
};

export default StatsSection;
// ================= components/StatsSection.jsx =================
import StatCard from "./StatCard";

const StatsSection = ({ stats }) => {
  const values = Object.values(stats);

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
      {Object.keys(stats).map((key) => (
        <StatCard
          key={key}
          title={
            key === "pending"
              ? "Pending"
              : key === "progress"
              ? "InProgress"
              : key === "completed"
              ? "Completed"
              : "Urgent"
          }
          value={values[key]}
          type={key}
          config={stats}
        />
      ))}
    </div>
  );
};

export default StatsSection;
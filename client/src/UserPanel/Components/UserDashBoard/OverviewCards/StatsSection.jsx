// StatsSection.jsx
import StatCard from "./StatCard";

const dashboardStats = [
  {
    id: 1,
    title: "Total Complaints",
    value: 320,
    color: "bg-yellow-500",
    progress: 90,
  },
  {
    id: 2,
    title: "Resolved Complaints",
    value: 210,
    color: "bg-green-500",
    progress: 60,
  },
  {
    id: 3,
    title: "Pending Complaints",
    value: 85,
    color: "bg-red-500",
    progress: 20,
  },
  {
    id: 4,
    title: "Active Connections",
    value: "500+",
    color: "bg-blue-500",
    progress: 10,
  },
];

const StatsSection = () => {
  return (
     <div className="grid grid-cols-4 gap-4">
      {dashboardStats.map((item) => (
        <StatCard
          key={item.id}
          title={item.title}
          value={item.value}
          color={item.color}
          progress={item.progress}
        />
      ))}
    </div>
  );
};

export default StatsSection;

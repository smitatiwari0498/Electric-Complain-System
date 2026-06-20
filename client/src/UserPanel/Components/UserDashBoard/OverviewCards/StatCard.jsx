// StatCard.jsx
const StatCard = ({ title, value, color, progress }) => {
  return (
    <div className="bg-white rounded shadow p-4">
      <div className="text-gray-500 text-sm">{title}</div>
      <div className="text-2xl font-bold mt-2">{value}</div>

      <div className="h-2 mt-4 rounded bg-gray-200">
        <div
          className={`h-full rounded ${color}`}
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
};

export default StatCard;

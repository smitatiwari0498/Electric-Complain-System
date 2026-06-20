import Card from "./UserDashBoard/ResolutionRate/Card";

const ComplaintsTodayCard = ({ complaintsData }) => {
  return (
    <Card title="Complaints Registered Today">
      <div className="flex items-center justify-between mb-3">
        <div className="text-sm text-gray-600">
          New Complaints:{" "}
          <span className="font-semibold text-gray-800">
            {complaintsData.total}
          </span>
        </div>

        <span
          className={`text-xs px-2 py-1 rounded ${
            complaintsData.loadStatus === "High"
              ? "bg-red-100 text-red-600"
              : "bg-green-100 text-green-600"
          }`}
        >
          {complaintsData.loadStatus} Load
        </span>
      </div>

      <div className="space-y-2 text-sm">
        {complaintsData.categories.map((category) => (
          <div key={category.type} className="flex justify-between">
            <span>{category.type}</span>
            <span>{category.count}</span>
          </div>
        ))}
      </div>

      <div className="mt-4 h-24 bg-blue-100 rounded flex items-center justify-center text-sm text-gray-500">
        Complaints Trend (Today)
      </div>

      <div className="mt-3 flex items-center justify-between text-xs text-gray-500">
        <span>
          ⬆ {complaintsData.changeFromYesterday} more than yesterday
        </span>
        <span>Updated: {complaintsData.lastUpdated}</span>
      </div>

      <button className="mt-4 w-full bg-blue-600 text-white text-sm py-2 rounded hover:bg-blue-700">
        View Today’s Complaints
      </button>
    </Card>
  );
};

export default ComplaintsTodayCard;

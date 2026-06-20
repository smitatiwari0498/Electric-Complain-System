const BottomSection = ({ upcomingDeadlines = [], recentActivities = [] }) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <Card title="Upcoming Deadlines" data={upcomingDeadlines} />
      <Card title="Recent Activities" data={recentActivities} />
    </div>
  );
};

const Card = ({ title, data = [] }) => (
  <div className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
    
    {/* Header */}
    <h3 className="text-base font-semibold text-gray-700 mb-4">
      {title}
    </h3>

    {/* Content */}
    <div className="space-y-3">
      {data.length === 0 && (
        <p className="text-sm text-gray-400">No data available</p>
      )}

      {data.map((item, index) => (
        <div
          key={index}
          className="flex items-center  justify-between  px-4 py-3 rounded-lg hover:bg-gray-100 transition shadow-xs"
        >
          <span className="text-sm text-gray-700 font-medium">
            {item.title}
          </span>

          {item.time && (
            <span className="text-xs text-gray-500 whitespace-nowrap ml-3">
              {item.time}
            </span>
          )}
        </div>
      ))}
    </div>
  </div>
);

export default BottomSection;
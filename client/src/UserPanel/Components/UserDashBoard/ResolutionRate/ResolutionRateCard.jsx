// ResolutionRateCard.jsx
import Card from "./Card";

const ResolutionRateCard = ({
  resolutionPercentage,
  totalComplaints,
  resolvedComplaints,
  pendingComplaints,
  lastUpdated,
}) => {
  return (
    <Card title="Resolution Rate">
      <div className="flex flex-col items-center justify-center">
        <div className="relative w-32 h-32 rounded-full bg-gray-200 flex items-center justify-center">
          <span className="text-2xl font-bold text-green-600">
            {resolutionPercentage}%
          </span>
        </div>

        <div className="mt-3 text-sm text-gray-600">
          Complaints Resolved Today
        </div>

        <div className="mt-4 w-full space-y-2 text-sm">
          <div className="flex justify-between">
            <span>Total Complaints</span>
            <span>{totalComplaints}</span>
          </div>
          <div className="flex justify-between">
            <span>Resolved</span>
            <span className="text-green-600 font-medium">
              {resolvedComplaints}
            </span>
          </div>
          <div className="flex justify-between">
            <span>Pending</span>
            <span className="text-red-600 font-medium">
              {pendingComplaints}
            </span>
          </div>
        </div>

        <div className="mt-3 text-xs text-gray-500">
          Updated: {lastUpdated}
        </div>
      </div>
    </Card>
  );
};

export default ResolutionRateCard;

import Card from "./Card";
import ProgressBar from "../OverviewCards/ProgressBar";
import ResolutionRateCard from "./ResolutionRateCard";
import ComplaintsTodayCard from "../../ComplaintsTodayCard";

const OverviewSection = ({ resolutionData = {}, complaintsData = {} }) => {
  const {
    percentage = 0,
    total = 0,
    resolved = 0,
    pending = 0,
    lastUpdated = "--",
  } = resolutionData;

  return (
    <div className="grid grid-cols-3 gap-4">

       <ComplaintsTodayCard complaintsData={complaintsData} />


      <ResolutionRateCard
        resolutionPercentage={percentage}
        totalComplaints={total}
        resolvedComplaints={resolved}
        pendingComplaints={pending}
        lastUpdated={lastUpdated}
      />

     
      <Card title="Complaint Sources">
        <ProgressBar label="Online Portal" value={70} />
        <ProgressBar label="Helpline" value={45} />
        <ProgressBar label="Office Visit" value={20} />
      </Card>
    </div>
  );
};

export default OverviewSection;

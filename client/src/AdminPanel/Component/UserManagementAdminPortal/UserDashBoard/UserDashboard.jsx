import React, { useState, useEffect } from "react";
import { getComplaints } from "../../../../UserPanel/Components/UserDashBoard/Complain/Utils/storage";

import FilterTabs from "./FilterTabs";
import OverviewChart from "./OverviewChart";
import ProgressSection from "./ProgressSection";

import ZoneTable from "./ZoneTable";
import YearlyProgress from "./YearlyProgress";

const initialStats = {
  total: 0,
  pending: 0,
  resolve: 0,
  process: 0,
  rejected: 0,
};

const UserDashboard = () => {
  const [activeFilter, setActiveFilter] = useState("Monthly");
  const [complaintStats, setComplaintStats] = useState(initialStats);

  useEffect(() => {
    const complaints = getComplaints();

    const calculatedStats = complaints.reduce(
      (accumulator, complaint) => {
        accumulator.total += 1;

        const status = complaint.status?.toLowerCase();

        if (status === "pending" || status === "padding") {
          accumulator.pending += 1;
        } else if (status === "resolve") {
          accumulator.resolve += 1;
        } else if (status === "process") {
          accumulator.process += 1;
        } else if (status === "rejected" || status === "reject") {
          accumulator.rejected += 1;
        }

        return accumulator;
      },
      { ...initialStats }
    );

    setComplaintStats(calculatedStats);
  }, [activeFilter]);

  return (
    <div className="min-h-screen p-4 bg-[#F8FAFC]">
      <div className="flex items-center justify-between mb-6">
       

        <FilterTabs
          activeFilter={activeFilter}
          setFilter={setActiveFilter}
        />
      </div>

      <div className="grid grid-cols-1 gap-6 mb-6 lg:grid-cols-3 ">
        <div className="lg:col-span-2 ">
          <OverviewChart filter={activeFilter}  />
        </div>

        <div className="h-full   ">
          <ProgressSection
            stats={complaintStats}
            filter={activeFilter}
            setFilter={setActiveFilter}
          />
        </div>
      </div>

      <div className="mb-6  ">
      {/*   <StatCards stats={complaintStats} /> */}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 ">
        <div className="lg:col-span-1">
          <YearlyProgress  stats={complaintStats} />
        </div>

        <div className="lg:col-span-2">
          <ZoneTable />
        </div>

        <div>
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;
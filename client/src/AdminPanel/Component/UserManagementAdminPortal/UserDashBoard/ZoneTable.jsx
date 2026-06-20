import React, { useEffect, useState } from "react";
import { getComplaints } from "../../../../UserPanel/Components/UserDashBoard/Complain/Utils/storage";

const ZoneTable = () => {
  const [zoneData, setZoneData] = useState([]);

  useEffect(() => {
    const complaints = getComplaints() || [];

    const zoneMap = {};

    complaints.forEach((complaint) => {
      const zoneName = complaint.zone || "Unknown";
      const status = complaint.status?.toLowerCase();

      if (!zoneMap[zoneName]) {
        zoneMap[zoneName] = {
          zoneName,
          pending: 0,
          resolved: 0,
          total: 0,
        };
      }

      zoneMap[zoneName].total += 1;

      if (status === "pending" || status === "padding") {
        zoneMap[zoneName].pending += 1;
      } else if (status === "resolve") {
        zoneMap[zoneName].resolved += 1;
      }
    });

    const zonesArray = Object.values(zoneMap);

    const highestZone = zonesArray.reduce(
      (max, zone) => (zone.total > max.total ? zone : max),
      zonesArray[0] || {}
    );

    const lowestZone = zonesArray.reduce(
      (min, zone) => (zone.total < min.total ? zone : min),
      zonesArray[0] || {}
    );

    setZoneData([
      { title: "Highest Complaint Zone", ...highestZone },
      { title: "Lowest Complaint Zone", ...lowestZone },
    ]);
  }, []);

  return (
    <div className="h-full p-6 bg-white border border-gray-100 shadow-xl rounded-3xl">
      <h3 className="mb-6 font-bold text-gray-700">Complaint Zones</h3>

      <div className="space-y-6">
        {zoneData.map((zone, index) => (
          <div
            key={index}
            className="p-5 border border-gray-200 shadow-xl rounded-2xl"
          >
            <h4 className="mb-4 text-xs font-bold tracking-wider text-gray-400 uppercase">
              {zone.title}
            </h4>

            <div className="grid grid-cols-2 gap-y-3">
              <div className="text-sm">
                <span className="text-gray-500">Zone Name :</span>
                <span className="ml-2 font-semibold text-gray-700">
                  {zone.zoneName}
                </span>
              </div>

              <div className="text-sm">
                <span className="text-gray-500">Pending Complaints :</span>
                <span className="ml-2 font-semibold text-gray-700">
                  {zone.pending}
                </span>
              </div>

              <div className="text-sm">
                <span className="text-gray-500">Total Complaints :</span>
                <span className="ml-2 font-semibold text-gray-700">
                  {zone.total}
                </span>
              </div>

              <div className="text-sm">
                <span className="text-gray-500">Resolved Complaints :</span>
                <span className="ml-2 font-semibold text-gray-700">
                  {zone.resolved}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ZoneTable;
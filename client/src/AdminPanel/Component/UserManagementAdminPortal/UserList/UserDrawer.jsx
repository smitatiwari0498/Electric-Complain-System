import { useMemo } from "react";

const TABS = ["Profile", "Complaints", "Activity"];

const UserDrawer = ({
  selectedUser,
  setSelectedUser,
  activeTab,
  setActiveTab,
  allComplaints = [],
}) => {
  if (!selectedUser) return null;

  const userComplaints = useMemo(() => {
    return allComplaints.filter(
      (c) => c.mobile_number === selectedUser.mobile_number
    );
  }, [allComplaints, selectedUser]);

  const complaintStats = useMemo(() => {
    return userComplaints.reduce(
      (acc, c) => {
        const status = c.status?.toLowerCase();
        acc.total += 1;
        if (status === "pending")      acc.pending  += 1;
        else if (status === "resolved")   acc.resolved += 1;
        else if (status === "inprogress") acc.process  += 1;
        else if (status === "rejected")   acc.rejected += 1;
        return acc;
      },
      { total: 0, pending: 0, resolved: 0, process: 0, rejected: 0 }
    );
  }, [userComplaints]);

  const radius         = 50;
  const circumference  = 2 * Math.PI * radius;
  let accumulatedPercent = 0;

  const chartSegments = [
    { value: complaintStats.resolved, color: "#22C55E" },
    { value: complaintStats.pending,  color: "#F59E0B" },
    { value: complaintStats.rejected, color: "#EF4444" },
    { value: complaintStats.process,  color: "#3B82F6" },
  ];

  return (
    <div className="fixed top-0 right-0 w-100 h-full bg-white shadow-xl p-6 flex flex-col z-50">

      {/* HEADER */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl text-blue-950 font-extrabold">User Details</h3>
        <button
          onClick={() => setSelectedUser(null)}
          className="text-gray-400 hover:text-gray-600"
        >
          ✕
        </button>
      </div>

      {/* PROFILE HEADER */}
      <div className="h-75 w-full bg-gradient-to-br from-[#5B8DB8] to-[#AFC6D9] flex flex-col justify-center items-center rounded-xl">
        <img
          src={selectedUser.profileImg || "https://cdn-icons-png.freepik.com/512/3135/3135789.png"}
          alt="user"
          className="w-45 h-45 rounded-full border-4 border-white object-cover shadow-md"
        />
        <div className="text-center mt-4">
          <div className="bg-gray-600/50 inline-block px-4 py-1 rounded">
            <h3 className="text-lg font-bold text-white">
              {selectedUser.user_name}
            </h3>
          </div>
          <p className="text-sm font-bold text-white mt-1">
            {selectedUser.mobile_number}
          </p>
        </div>
      </div>

      {/* TABS */}
      <div className="mt-4 flex justify-center gap-8 mb-4 bg-blue-50 p-3 rounded-xl">
        {TABS.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-1 text-md rounded-full ${
              activeTab === tab
                ? "bg-indigo-500 text-white"
                : "bg-white text-gray-600"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* CONTENT */}
      <div className="flex-1 overflow-y-auto text-sm">

        {/* PROFILE TAB */}
        {activeTab === "Profile" && (
          <div className="bg-blue-50 p-4 rounded-lg space-y-4 text-[15px]">
            <p>
              <span className="text-gray-500 font-semibold">Name:</span>{" "}
              {selectedUser.user_name || "N/A"}
            </p>
            <p>
              <span className="text-gray-500 font-semibold">Mobile:</span>{" "}
              {selectedUser.mobile_number || "N/A"}
            </p>
            <p>
              <span className="text-gray-500 font-semibold">Email:</span>{" "}
              {selectedUser.email || "N/A"}
            </p>
            <p>
              <span className="text-gray-500 font-semibold">Address:</span>{" "}
              {selectedUser.address || "N/A"}
            </p>
            <p>
              <span className="text-gray-500 font-semibold">Total Complaints:</span>{" "}
              {selectedUser.total_complaints || 0}
            </p>
          </div>
        )}

        {/* COMPLAINTS TAB */}
        {activeTab === "Complaints" && (
          <div>
            <p className="mb-2 font-semibold">
              Total: {userComplaints.length}
            </p>
            {userComplaints.length === 0 ? (
              <p className="text-gray-400 text-center py-4">No complaints found</p>
            ) : (
              <table className="w-full text-xs border rounded-lg overflow-hidden">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="p-2 text-left">Sr.</th>
                    <th className="p-2 text-left">Type</th>
                    <th className="p-2 text-left">Status</th>
                    <th className="p-2 text-left">Zone</th>
                  </tr>
                </thead>
                <tbody>
                  {userComplaints.map((c, index) => (
                    <tr key={index} className="border-t">
                      <td className="p-2">{index + 1}</td>
                      <td className="p-2">{c.type_name || "N/A"}</td>
                      <td className="p-2">
                        <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                          c.status === "Pending"     ? "bg-yellow-100 text-yellow-700" :
                          c.status === "Resolved"    ? "bg-green-100 text-green-700"   :
                          c.status === "InProgress"  ? "bg-blue-100 text-blue-700"     :
                          "bg-red-100 text-red-700"
                        }`}>
                          {c.status || "N/A"}
                        </span>
                      </td>
                      <td className="p-2">{c.zone_name || "N/A"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}

        {/* ACTIVITY TAB */}
        {activeTab === "Activity" && (
          <div className="flex flex-col items-center">
            <svg className="w-40 h-40 -rotate-90">
              <circle
                cx="80" cy="80" r={radius}
                stroke="#E5E7EB" strokeWidth="10" fill="transparent"
              />
              {chartSegments.map((segment, index) => {
                const percent = complaintStats.total
                  ? (segment.value / complaintStats.total) * 100
                  : 0;
                const length = (percent / 100) * circumference;
                const offset = circumference - (accumulatedPercent / 100) * circumference;
                accumulatedPercent += percent;

                return (
                  <circle
                    key={index}
                    cx="80" cy="80" r={radius}
                    stroke={segment.color}
                    strokeWidth="10"
                    fill="transparent"
                    strokeDasharray={`${length} ${circumference - length}`}
                    strokeDashoffset={offset}
                    strokeLinecap="round"
                  />
                );
              })}
            </svg>

            <div className="mt-3 text-xs space-y-1 text-center">
              <p className="font-semibold">Total: {complaintStats.total}</p>
              <p className="text-green-600">Resolved:    {complaintStats.resolved}</p>
              <p className="text-yellow-600">Pending:    {complaintStats.pending}</p>
              <p className="text-blue-600">In Progress: {complaintStats.process}</p>
              <p className="text-red-600">Rejected:    {complaintStats.rejected}</p>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default UserDrawer;
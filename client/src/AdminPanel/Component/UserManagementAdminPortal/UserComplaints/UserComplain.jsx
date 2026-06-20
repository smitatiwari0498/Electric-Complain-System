import { useEffect, useState } from "react";
import { getComplaints } from "../../../../UserPanel/Components/UserDashBoard/Complain/Utils/storage.js";
import Pagination from "../../StaffManagement/CommonComponent/Pagination.jsx";

const UserComplain = ({complaints}) => {
 
  const [selectedZone, setSelectedZone] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 6;

  useEffect(() => {
        
  }, []);

  const zoneList = ["All", ...new Set(complaints.map((item) => item.zone || "Unknown"))];

  const filteredComplaints =
    selectedZone === "All"
      ? complaints
      : complaints.filter((item) => item.zone === selectedZone);

  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedComplaints = filteredComplaints.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="flex gap-3 mb-6 flex-wrap">
        {zoneList.map((zone) => (
          <button
            key={zone}
            onClick={() => {
              setSelectedZone(zone);
              setCurrentPage(1);
            }}
            className={`px-4 py-2 rounded-lg text-sm font-semibold ${
              selectedZone === zone
                ? "bg-purple-600 text-white"
                : "bg-white border border-gray-200"
            }`}
          >
            {zone}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-xl shadow border border-gray-200 overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-gray-100 text-xs uppercase text-gray-600">
              <th className="px-6 py-4">Sr</th>
              <th className="px-6 py-4">Name</th>
              <th className="px-6 py-4">Mobile</th>
              <th className="px-6 py-4">Address</th>
              <th className="px-6 py-4">Zone</th>
              <th className="px-6 py-4">Complaint</th>
            </tr>
          </thead>

          <tbody>
            {paginatedComplaints.map((item, index) => (
              <tr
                key={index}
                className="border border-t border-gray-200 hover:shadow-sm transition-colors cursor-pointer"
              >
                <td className="px-6 py-4">{startIndex + index + 1}</td>
                <td className="px-6 py-4 font-semibold">{item.user_name}</td>
                <td className="px-6 py-4">{item.mobile_number}</td>
                <td className="px-6 py-4">{item.address}</td>
                <td className="px-6 py-4">
                  <span className="px-2 py-1 text-xs bg-indigo-100 text-indigo-700 rounded-full">
                    {item.zone_name}
                  </span>
                </td>
                <td className="px-6 py-4">{item.type_name}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Pagination
        currentPage={currentPage}
        totalItems={filteredComplaints.length}
        itemsPerPage={itemsPerPage}
        onPageChange={setCurrentPage}
      />
    </div>
  );
};

export default UserComplain;
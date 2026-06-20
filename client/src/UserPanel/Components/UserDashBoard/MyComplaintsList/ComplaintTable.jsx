import { useState } from "react";
import { FaSort, FaSortUp, FaSortDown } from "react-icons/fa";
import ComplaintRow from "./ComplaintRow";
import EditComplaintModal from "./EditComplaintModal";


const ComplaintTable = ({ data, handleSort, sortConfig, onDelete, refreshComplaints }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedId, setSelectedId] = useState(null);

  console.log(data);

  const openModal = (id) => {
    setSelectedId(id);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setSelectedId(null);
    setIsModalOpen(false);
  };

  const handleUpdate = () => {
    refreshComplaints && refreshComplaints();
  };

  const getSortIcon = (columnKey) => {
    if (sortConfig.key !== columnKey) {
      return <FaSort className="text-gray-400 text-xs" />;
    }

    return sortConfig.direction === "asc" ? (
      <FaSortUp className="text-blue-600 text-xs" />
    ) : (
      <FaSortDown className="text-blue-600 text-xs" />
    );
  };

  return (
    <div className="bg-white rounded-lg shadow-sm">
      <div className="overflow-x-auto sm:overflow-x-auto md:overflow-x-auto lg:overflow-visible">
        <table className="min-w-225 w-full text-sm">
          <thead className="bg-gray-100 text-gray-700">
            <tr>
              <th className="p-3 text-left">Sr No</th>

              <th
                onClick={() => handleSort("id")}
                className="p-3 text-left cursor-pointer select-none"
              >
                <div className="flex items-center gap-2">
                  <span>Complaint ID</span>
                  {getSortIcon("id")}
                </div>
              </th>

              <th
                onClick={() => handleSort("complainType")}
                className="p-3 text-left cursor-pointer select-none"
              >
                <div className="flex items-center gap-2">
                  <span>Category</span>
                  {getSortIcon("complainType")}
                </div>
              </th>

              <th className="p-3 text-left">Address</th>
              <th className="p-3 text-left">Date</th>

              <th
                onClick={() => handleSort("status")}
                className="p-3 text-left cursor-pointer select-none"
              >
                <div className="flex items-center gap-2">
                  <span>Status</span>
                  {getSortIcon("status")}
                </div>
              </th>

              <th className="p-3 text-center">Action</th>
            </tr>
          </thead>

          <tbody>
            {data.length > 0 ? (
              data.map((complaint, index) => (
                <ComplaintRow
                  key={complaint.complaint_id}
                  item={complaint}
                  index={index}
                  onDelete={onDelete}
                  onEdit={openModal}
                />
              ))
            ) : (
              <tr>
                <td colSpan="7" className="p-6 text-center text-gray-500">
                  No complaints found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <EditComplaintModal
        isOpen={isModalOpen}
        onClose={closeModal}
        complaintId={selectedId}
        onUpdate={handleUpdate}
      />
    </div>
  );
};

export default ComplaintTable;
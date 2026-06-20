import { useState, useEffect } from "react";
import axios from "axios";
import StaffDataEdit from "../CommonComponent/StaffDataEdit.jsx";
import StaffAdd from "../StaffAdd/StaffAdd.jsx";
import Pagination from "../CommonComponent/Pagination.jsx";
import StaffTable from "./StaffTable";
import ConfirmModal from "../CommonComponent/ConfirmModal.jsx";
import StaffPerformance from "../StaffPerformance/StaffPerformance.jsx";
import { Toaster, toast } from "react-hot-toast";

const StaffList = () => {
  const [staffList, setStaffList]         = useState([]);
  const [isEditOpen, setIsEditOpen]       = useState(false);
  const [selectedStaffId, setSelectedStaffId] = useState(null);
  const [isAddOpen, setIsAddOpen]         = useState(false);
  const [currentPage, setCurrentPage]     = useState(1);
  const [sortConfig, setSortConfig]       = useState({ key: null, direction: "asc" });
  const [confirmModal, setConfirmModal]   = useState(null);
  const [loading, setLoading]             = useState(true);

  const token   = localStorage.getItem("token");
  const headers = { Authorization: `Bearer ${token}` };

  const itemsPerPage = 6;

  /* ===== FETCH ALL STAFF ===== */
  const fetchStaff = async () => {
    try {
      setLoading(true);
      const { data } = await axios.get(
        "http://localhost:5000/staff/getAll",
        { headers }
      );
      setStaffList(data);
    } catch (err) {
      toast.error("Failed to load staff");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStaff();
  }, []);

  /* ===== DELETE STAFF ===== */
  const requestDeactivateStaff = (staffId) => {
    setConfirmModal({ type: "deactivate", staffId });
  };

  const confirmDeactivateStaff = async () => {
    try {
      await axios.delete(
        `http://localhost:5000/staff/${confirmModal.staffId}`,
        { headers }
      );
      toast.success("Staff deleted successfully");
      fetchStaff();
    } catch (err) {
      toast.error("Failed to delete staff");
    } finally {
      setConfirmModal(null);
    }
  };

  /* ===== SORT ===== */
  const handleSort = (key) => {
    let direction = "asc";
    if (sortConfig.key === key && sortConfig.direction === "asc") {
      direction = "desc";
    }
    setSortConfig({ key, direction });

    const sortedData = [...staffList].sort((a, b) => {
      if (a[key] < b[key]) return direction === "asc" ? -1 : 1;
      if (a[key] > b[key]) return direction === "asc" ? 1 : -1;
      return 0;
    });

    setStaffList(sortedData);
    setCurrentPage(1);
  };

  /* ===== EDIT ===== */
  const handleEdit = (staffId) => {
    setSelectedStaffId(staffId);
    setIsEditOpen(true);
  };

  const indexOfLastItem  = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems     = staffList.slice(indexOfFirstItem, indexOfLastItem);

  if (isAddOpen) {
    return (
      <StaffAdd
        onClose={() => setIsAddOpen(false)}
        onSuccess={fetchStaff}
      />
    );
  }

  return (
    <>
      <Toaster position="top-right" />
      <div className="bg-white w-full rounded-3xl p-6 shadow-sm border border-gray-100 mt-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Staff List</h2>
          <button
            onClick={() => setIsAddOpen(true)}
            className="bg-green-600 px-4 py-2 rounded-lg text-white text-sm font-medium hover:bg-green-700"
          >
            Add Staff
          </button>
        </div>

        {loading ? (
          <div className="flex justify-center py-16">
            <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : (
          <StaffTable
            staff={currentItems}
            currentPage={currentPage}
            itemsPerPage={itemsPerPage}
            sortConfig={sortConfig}
            onSort={handleSort}
            onEdit={handleEdit}
            onDeactivate={requestDeactivateStaff}
          />
        )}

        <Pagination
          currentPage={currentPage}
          totalItems={staffList.length}
          itemsPerPage={itemsPerPage}
          onPageChange={setCurrentPage}
        />

        <StaffDataEdit
          isOpen={isEditOpen}
          staffId={selectedStaffId}
          onClose={() => setIsEditOpen(false)}
          onUpdate={fetchStaff}
        />

        {confirmModal?.type === "deactivate" && (
          <ConfirmModal
            title="Delete Staff"
            message="Are you sure you want to delete this staff member?"
            onCancel={() => setConfirmModal(null)}
            onConfirm={confirmDeactivateStaff}
          />
        )}
      </div>
    </>
  );
};

export default StaffList;
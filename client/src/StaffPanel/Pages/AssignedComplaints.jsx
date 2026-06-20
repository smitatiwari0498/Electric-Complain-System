import React, { useMemo, useState, useEffect } from "react";
import axios from "axios";
import Header         from "../Components/AssignedComplaints/Header";
import ComplaintsTable from "../Components/AssignedComplaints/ComplaintsTable";
import SidePanel      from "../Components/AssignedComplaints/SidePanel";

const AssignedComplaints = () => {
  const [tableData, setTableData]                 = useState([]);
  const [selectedComplaint, setSelectedComplaint] = useState(null);
  const [loading, setLoading]                     = useState(true);
  const [filters, setFilters]                     = useState({
    searchId:   "",
    searchUser: "",
    status:     "All",
    priority:   "All",
  });

  const token = localStorage.getItem("token");

  /* ===== FETCH ===== */
  const fetchComplaints = async () => {
    try {
      setLoading(true);
      const { data } = await axios.get(
        "http://localhost:5000/staff/staff-complaints",
        { headers: { Authorization: `Bearer ${token}` } }
      );

      const formatted = data.map((c) => ({
        id:          c.complaint_id,
        user:        c.user_name     || "—",
        mobile:      c.mobile_number || "—",
        address:     c.address       || "—",
        category:    c.type_name     || "—",
        zone:        c.zone_name     || "—",
        subject:     c.description   || "—",
        priority:    c.priority      || "—",
        status:      c.status        || "Pending",
        createdAt:   new Date(c.created_at).toLocaleString(),
        dueAt:       c.resolved_at ? new Date(c.resolved_at).toLocaleString() : "—",
        description: c.description   || "—",
      }));

      setTableData(formatted);
    } catch (err) {
      if (err.response?.status === 401) {
        localStorage.clear();
        window.location.href = "/userAdminLogin";
      }
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchComplaints();
  }, []);

  /* ===== FILTER ===== */
  const filteredData = useMemo(() => {
    return tableData.filter((item) => {
      const matchId       = String(item.id).toLowerCase().includes(filters.searchId.toLowerCase());
      const matchUser     = item.user.toLowerCase().includes(filters.searchUser.toLowerCase());
      const matchStatus   = filters.status   === "All" || item.status   === filters.status;
      const matchPriority = filters.priority === "All" || item.priority === filters.priority;
      return matchId && matchUser && matchStatus && matchPriority;
    });
  }, [filters, tableData]);

  /* ===== STATUS UPDATE ===== */
  const handleStatusChange = async (id, newStatus) => {
    try {
      await axios.put(
        `http://localhost:5000/admin/status/${id}`,
        { status: newStatus },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setTableData((prev) =>
        prev.map((item) => item.id === id ? { ...item, status: newStatus } : item)
      );

      setSelectedComplaint((prev) => {
        if (prev && prev.id === id) return { ...prev, status: newStatus };
        return prev;
      });
    } catch (err) {
      console.error("Status update error:", err);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="p-4 bg-blue-50 min-h-screen relative">
      <Header filters={filters} setFilters={setFilters} />

      <ComplaintsTable
        data={filteredData}
        onView={(item) => setSelectedComplaint(item)}
        onStatusChange={handleStatusChange}
      />

      <SidePanel
        open={!!selectedComplaint}
        data={selectedComplaint}
        onClose={() => setSelectedComplaint(null)}
        onUpdateStatus={handleStatusChange}
      />
    </div>
  );
};

export default AssignedComplaints;
import { useEffect, useState } from "react";
import axios from "axios";
import { FiX } from "react-icons/fi";
import StatCards from "../Component/ComplainManagament/StatCard";

const STATUS_COLORS = {
  pending:       "bg-yellow-100 text-yellow-700",
  resolved:      "bg-green-100 text-green-700",
  rejected:      "bg-red-100 text-red-700",
  InProgress	: "bg-blue-100 text-blue-700",
};

const PRIORITY_COLORS = {
  Low:      "bg-gray-100 text-gray-600",
  Medium:   "bg-yellow-100 text-yellow-700",
  High:     "bg-orange-100 text-orange-700",
  Critical: "bg-red-100 text-red-700",
};

/* ===== ASSIGN MODAL ===== */
const AssignModal = ({ complaint, token, onClose, onAssigned }) => {
  const [staffList, setStaffList]         = useState([]);
  const [selectedStaff, setSelectedStaff] = useState("");
  const [notes, setNotes]                 = useState("");
  const [loading, setLoading]             = useState(true);
  const [submitting, setSubmitting]       = useState(false);

  const headers = { Authorization: `Bearer ${token}` };

  useEffect(() => {
    axios.get(
      `http://localhost:5000/admin/${complaint.complaint_id}/staff`,
      { headers }
    )
    .then(({ data }) => setStaffList(data))
    .catch((err) => console.error(err))
    .finally(() => setLoading(false));
  }, []);

  const handleAssign = async () => {
    if (!selectedStaff) {
      alert("Please select a staff member");
      return;
    }
    try {
      setSubmitting(true);
      await axios.post(
        `http://localhost:5000/admin/${complaint.complaint_id}/assign`,
        { staff_id: selectedStaff, notes },
        { headers }
      );
      onAssigned();
      onClose();
    } catch (err) {
      alert(err.response?.data?.message || "Assignment failed");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white w-full max-w-md rounded-2xl shadow-xl overflow-hidden">

        {/* HEADER */}
        <div className="bg-blue-600 text-white px-6 py-4 flex justify-between items-center">
          <div>
            <h3 className="font-bold text-lg">Assign Complaint</h3>
            <p className="text-xs opacity-80">
              #{complaint.complaint_id} — {complaint.type_name}
            </p>
          </div>
          <button onClick={onClose} className="hover:opacity-70">
            <FiX size={20} />
          </button>
        </div>

        <div className="p-6 space-y-4">

          {/* COMPLAINT INFO */}
          <div className="bg-gray-50 rounded-xl p-4 space-y-1">
            <p className="text-xs text-gray-500">
              Zone: <span className="font-medium text-gray-700">{complaint.zone_name}</span>
            </p>
            <p className="text-xs text-gray-500">
              Priority: <span className="font-medium text-gray-700">{complaint.priority}</span>
            </p>
            <p className="text-xs text-gray-500">
              User: <span className="font-medium text-gray-700">{complaint.user_name}</span>
            </p>
          </div>

          {/* STAFF SELECT */}
          <div>
            <label className="text-sm font-medium text-gray-700 mb-2 block">
              Select Staff (Same Zone)
            </label>
            {loading ? (
              <div className="flex justify-center py-4">
                <div className="w-6 h-6 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
              </div>
            ) : staffList.length === 0 ? (
              <p className="text-sm text-red-400 text-center py-4">
                No staff available in this zone
              </p>
            ) : (
              <div className="space-y-2 max-h-48 overflow-y-auto">
                {staffList.map((s) => (
                  <label
                    key={s.staff_id}
                    className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-colors ${
                      selectedStaff === s.staff_id
                        ? "border-blue-500 bg-blue-50"
                        : "border-gray-200 hover:bg-gray-50"
                    }`}
                  >
                    <input
                      type="radio"
                      name="staff"
                      value={s.staff_id}
                      checked={selectedStaff === s.staff_id}
                      onChange={() => setSelectedStaff(s.staff_id)}
                      className="accent-blue-600"
                    />
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-700">
                        {s.first_name} {s.last_name}
                      </p>
                      <p className="text-xs text-gray-400">{s.mobile_number}</p>
                    </div>
                    <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                      s.is_available
                        ? "bg-green-100 text-green-600"
                        : "bg-red-100 text-red-600"
                    }`}>
                      {s.is_available ? "Available" : "Busy"}
                    </span>
                  </label>
                ))}
              </div>
            )}
          </div>

          {/* NOTES */}
          <div>
            <label className="text-sm font-medium text-gray-700 mb-2 block">
              Notes (Optional)
            </label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={3}
              placeholder="Any special instructions..."
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-200 resize-none"
            />
          </div>

          {/* BUTTONS */}
          <div className="flex gap-3 pt-2">
            <button
              onClick={onClose}
              className="flex-1 py-2.5 border border-gray-200 rounded-xl text-sm font-medium text-gray-600 hover:bg-gray-50 transition"
            >
              Cancel
            </button>
            <button
              onClick={handleAssign}
              disabled={submitting || !selectedStaff}
              className="flex-1 py-2.5 bg-blue-600 text-white rounded-xl text-sm font-medium hover:bg-blue-700 transition disabled:opacity-60"
            >
              {submitting ? "Assigning..." : "Assign"}
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};

/* ===== MAIN COMPONENT ===== */
const ComplaintManagement = () => {
  const [complaints, setComplaints]         = useState([]);
  const [loading, setLoading]               = useState(true);
  const [search, setSearch]                 = useState("");
  const [filterStatus, setFilterStatus]     = useState("all");
  const [filterPriority, setFilterPriority] = useState("all");
  const [actionLoading, setActionLoading]   = useState(null);
  const [assignModal, setAssignModal]       = useState(null);

  const token   = localStorage.getItem("token");
  const headers = { Authorization: `Bearer ${token}` };

  const fetchComplaints = async () => {
    try {
      setLoading(true);
      const { data } = await axios.get(
        "http://localhost:5000/admin/getAll",
        { headers }
      );
      setComplaints(data);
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

  const updateStatus = async (id, status) => {
    try {
      setActionLoading(id);
      await axios.patch(
        `http://localhost:5000/admin/status/${id}`,
        { status },
        { headers }
      );
      await fetchComplaints();
    } catch (err) {
      console.error(err);
    } finally {
      setActionLoading(null);
    }
  };

  const filtered = complaints.filter((c) => {
    const matchSearch =
      c.user_name?.toLowerCase().includes(search.toLowerCase()) ||
      c.type_name?.toLowerCase().includes(search.toLowerCase()) ||
      c.zone_name?.toLowerCase().includes(search.toLowerCase()) ||
      String(c.complaint_id).includes(search);

    const matchStatus =
      filterStatus === "all" || c.status?.toLowerCase() === filterStatus;

    const matchPriority =
      filterPriority === "all" ||
      c.priority?.toLowerCase() === filterPriority.toLowerCase();

    return matchSearch && matchStatus && matchPriority;
  });

  const counts = {
    total:    complaints.length,
    pending:  complaints.filter((c) => c.status?.toLowerCase() === "pending").length,
    progress: complaints.filter((c) => c.status?.toLowerCase() === "inprogress").length,
    resolved: complaints.filter((c) => c.status?.toLowerCase() === "resolved").length,
    rejected: complaints.filter((c) => c.status?.toLowerCase() === "rejected").length,
  };

  return (
    <div className="p-6 bg-[#F9FAFB] min-h-screen space-y-6">

      {/* HEADER */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-xl font-bold text-gray-800">Complaint Management</h2>
          <p className="text-sm text-gray-400 mt-1">Manage and update complaint statuses</p>
        </div>
      </div>

      {/* SUMMARY CARDS */}
        
      <StatCards counts={counts} />
      {/* FILTERS */}
      <div className="flex flex-col sm:flex-row gap-3">
        <input
          type="text"
          placeholder="Search by name, type, zone, ID..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border border-gray-200 rounded-lg px-4 py-2 text-sm outline-none flex-1"
        />
        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none"
        >
          <option value="all">All Status</option>
          <option value="pending">Pending</option>
          <option value="inprogress">In Progress</option>
          <option value="resolved">Resolved</option>
          <option value="rejected">Rejected</option>
        </select>
        <select
          value={filterPriority}
          onChange={(e) => setFilterPriority(e.target.value)}
          className="border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none"
        >
          <option value="all">All Priority</option>
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
          <option value="Critical">Critical</option>
        </select>
      </div>

      {/* TABLE */}
      <div className="bg-white rounded-2xl shadow-sm overflow-x-auto">
        {loading ? (
          <div className="flex justify-center items-center py-16">
            <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : filtered.length === 0 ? (
          <p className="text-center text-gray-400 py-16">No complaints found</p>
        ) : (
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-gray-500 text-left border-b border-gray-100">
              <tr>
                <th className="px-5 py-4 font-medium">#ID</th>
                <th className="px-5 py-4 font-medium">User</th>
                <th className="px-5 py-4 font-medium">Type</th>
                <th className="px-5 py-4 font-medium">Zone</th>
                <th className="px-5 py-4 font-medium">Priority</th>
                <th className="px-5 py-4 font-medium">Status</th>
                <th className="px-5 py-4 font-medium">Date</th>
                <th className="px-5 py-4 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtered.map((c) => {
                const isLoading = actionLoading === c.complaint_id;
                const status    = c.status?.toLowerCase();

                return (
                  <tr key={c.complaint_id} className="hover:bg-gray-50 transition-colors">

                    <td className="px-5 py-4 font-bold text-blue-600">
                      #{c.complaint_id}
                    </td>

                    <td className="px-5 py-4">
                      <p className="font-medium text-gray-700">{c.user_name || "—"}</p>
                      <p className="text-xs text-gray-400">{c.mobile_number || "—"}</p>
                    </td>

                    <td className="px-5 py-4 text-gray-600">{c.type_name || "—"}</td>
                    <td className="px-5 py-4 text-gray-600">{c.zone_name || "—"}</td>

                    <td className="px-5 py-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${PRIORITY_COLORS[c.priority] || "bg-gray-100 text-gray-600"}`}>
                        {c.priority || "—"}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${STATUS_COLORS[status] || "bg-gray-100 text-gray-600"}`}>
                        {c.status || "—"}
                      </span>
                    </td>

                    <td className="px-5 py-4 text-gray-400 text-xs">
                      {new Date(c.created_at).toLocaleDateString("en-GB", {
                        day: "2-digit", month: "short", year: "numeric",
                      })}
                    </td>

                    <td className="px-5 py-4">
                      {isLoading ? (
                        <div className="w-5 h-5 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
                      ) : (
                        <div className="flex gap-2 flex-wrap">

                          {/* ASSIGN — modal open */}
                          {status === "pending" && (
                            <button
                              onClick={() => setAssignModal(c)}
                              className="px-3 py-1 bg-blue-600 text-white text-xs rounded-lg hover:bg-blue-700 transition-colors"
                            >
                              Assign
                            </button>
                          )}

                          {/* RESOLVE */}
                          {status === "in-progress" && (
                            <button
                              onClick={() => updateStatus(c.complaint_id, "resolved")}
                              className="px-3 py-1 bg-green-600 text-white text-xs rounded-lg hover:bg-green-700 transition-colors"
                            >
                              Resolve
                            </button>
                          )}

                          {/* REJECT */}
                          {(status === "pending" || status === "in-progress") && (
                            <button
                              onClick={() => updateStatus(c.complaint_id, "Rejected")}
                              className="px-3 py-1 bg-red-500 text-white text-xs rounded-lg hover:bg-red-600 transition-colors"
                            >
                              Reject
                            </button>
                          )}

                          {(status === "resolved" || status === "rejected") && (
                            <span className="text-xs text-gray-300 italic">Closed</span>
                          )}

                        </div>
                      )}
                    </td>

                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>

      {/* FOOTER */}
      {!loading && (
        <p className="text-xs text-gray-400">
          Showing {filtered.length} of {complaints.length} complaints
        </p>
      )}

      {/* ASSIGN MODAL */}
      {assignModal && (
        <AssignModal
          complaint={assignModal}
          token={token}
          onClose={() => setAssignModal(null)}
          onAssigned={fetchComplaints}
        />
      )}

    </div>
  );
};

export default ComplaintManagement;
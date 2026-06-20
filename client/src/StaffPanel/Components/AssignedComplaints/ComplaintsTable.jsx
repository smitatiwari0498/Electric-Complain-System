import { FaEye, FaCheckCircle, FaClock, FaPlay } from "react-icons/fa";

const ComplaintsTable = ({ data, onView, onStatusChange }) => {
  const getPriorityClass = (priority) => {
    const colors = {
      low:      "text-green-600 bg-green-50 border-green-100",
      medium:   "text-yellow-600 bg-yellow-50 border-yellow-100",
      high:     "text-orange-600 bg-orange-50 border-orange-100",
      critical: "text-red-600 bg-red-50 border-red-100",
    };
    return colors[priority?.toLowerCase()] || "text-gray-500 bg-gray-50";
  };

  const getStatusClass = (status) => {
    switch (status) {
      case "Pending":    return "text-amber-700 bg-amber-100 ring-1 ring-amber-200";
      case "InProgress": return "text-blue-700 bg-blue-100 ring-1 ring-blue-200";
      case "Working":    return "text-purple-700 bg-purple-100 ring-1 ring-purple-200";
      case "Resolved":   return "text-emerald-700 bg-emerald-100 ring-1 ring-emerald-200";
      case "Rejected":   return "text-red-700 bg-red-100 ring-1 ring-red-200";
      default:           return "text-slate-700 bg-slate-100 ring-1 ring-slate-200";
    }
  };

  if (data.length === 0) {
    return (
      <div className="mt-6 bg-white rounded-xl shadow-sm border border-slate-200 p-16 text-center text-gray-400">
        No complaints found
      </div>
    );
  }

  return (
    <div className="mt-6 bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
      <table className="w-full text-left border-collapse">
        <thead className="bg-slate-50 border-b border-slate-200">
          <tr>
            <th className="p-4 font-semibold text-slate-700 text-sm">ID</th>
            <th className="p-4 font-semibold text-slate-700 text-sm">User & Subject</th>
            <th className="p-4 font-semibold text-slate-700 text-sm">Category</th>
            <th className="p-4 font-semibold text-slate-700 text-sm">Priority</th>
            <th className="p-4 font-semibold text-slate-700 text-sm">Status</th>
            <th className="p-4 font-semibold text-slate-700 text-sm">Timeline</th>
            <th className="p-4 font-semibold text-slate-700 text-sm text-center">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {data.map((complaint) => (
            <tr
              key={complaint.id}
              onClick={() => onView(complaint)}
              className="hover:bg-blue-50/50 transition-colors cursor-pointer"
            >
              <td className="p-4 text-blue-600 font-bold text-xs">
                #{complaint.id}
              </td>
              <td className="p-4">
                <div className="flex flex-col">
                  <span className="font-semibold text-slate-800">{complaint.user}</span>
                  <span className="text-xs text-slate-500 truncate max-w-40">{complaint.subject}</span>
                </div>
              </td>
              <td className="p-4 text-slate-600 text-sm">{complaint.category}</td>
              <td className="p-4">
                <span className={`px-2 py-1 rounded text-[11px] font-bold uppercase border ${getPriorityClass(complaint.priority)}`}>
                  {complaint.priority}
                </span>
              </td>
              <td className="p-4">
                <span className={`${getStatusClass(complaint.status)} px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider`}>
                  {complaint.status}
                </span>
              </td>
              <td className="p-4 text-xs space-y-1">
                <div className="flex items-center gap-1.5 text-slate-500">
                  <FaClock size={12} className="text-blue-400" /> {complaint.createdAt}
                </div>
                <div className="text-[10px] font-bold text-red-400 uppercase">
                  Due: {complaint.dueAt}
                </div>
              </td>
              <td className="p-4">
                <div className="flex items-center justify-center gap-2">

                  {/* VIEW */}
                  <button
                    onClick={(e) => { e.stopPropagation(); onView(complaint); }}
                    className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
                    title="View Details"
                  >
                    <FaEye size={16} />
                  </button>

                  {/* InProgress → Working */}
                  {complaint.status === "InProgress" && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onStatusChange(complaint.id, "Working");
                      }}
                      className="p-2 text-purple-500 hover:text-purple-700 hover:bg-purple-50 rounded-lg transition-all"
                      title="Start Working"
                    >
                      <FaPlay size={14} />
                    </button>
                  )}

                  {/* Working → Resolved */}
                  {complaint.status === "Working" && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onStatusChange(complaint.id, "Resolved");
                      }}
                      className="p-2 text-emerald-500 hover:text-emerald-700 hover:bg-emerald-50 rounded-lg transition-all"
                      title="Mark Resolved"
                    >
                      <FaCheckCircle size={16} />
                    </button>
                  )}

                  {/* Resolved — no action */}
                  {complaint.status === "Resolved" && (
                    <span className="text-xs text-emerald-500 font-semibold">Done</span>
                  )}

                  {/* Rejected */}
                  {complaint.status === "Rejected" && (
                    <span className="text-xs text-red-400 font-semibold">Rejected</span>
                  )}

                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ComplaintsTable;
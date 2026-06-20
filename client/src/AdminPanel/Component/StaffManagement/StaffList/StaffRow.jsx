import { MdDeleteForever } from "react-icons/md";
import { FaEdit } from "react-icons/fa";
import { toast } from "react-hot-toast";

const StaffRow = ({ staff, index, currentPage, itemsPerPage, onEdit, onDeactivate }) => {

  const handleEditClick = () => {
    onEdit(staff.staff_id);
  };

  const handleDeactivateClick = () => {
    onDeactivate(staff.staff_id);
  };

  return (
    <tr className="border-t border-gray-200 hover:shadow-sm text-sm">

      {/* SR NO */}
      <td className="p-4 text-gray-600">
        {(currentPage - 1) * itemsPerPage + index + 1}
      </td>

      {/* ID */}
      <td className="p-4 font-semibold text-blue-600">
        #{staff.staff_id}
      </td>

      {/* FULL NAME */}
      <td className="p-4">
        {staff.first_name} {staff.last_name}
      </td>

      {/* MOBILE */}
      <td className="p-4">{staff.mobile_number || "—"}</td>

      {/* EMAIL */}
      <td className="p-4">{staff.email || "—"}</td>

      {/* ROLE */}
      <td className="p-4">
        <span className="px-2 py-1 bg-blue-50 text-blue-600 rounded-full text-xs font-medium">
          {staff.role_name || "—"}
        </span>
      </td>

      {/* ZONE */}
      <td className="p-4">
        <span className="px-2 py-1 bg-purple-50 text-purple-600 rounded-full text-xs font-medium">
          {staff.zone_name || "—"}
        </span>
      </td>

      {/* AVAILABLE */}
      <td className="p-4">
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
          staff.is_available
            ? "bg-green-100 text-green-600"
            : "bg-red-100 text-red-600"
        }`}>
          {staff.is_available ? "Available" : "Busy"}
        </span>
      </td>

      {/* CREATED AT */}
      <td className="p-4 text-gray-400 text-xs">
        {staff.created_at
          ? new Date(staff.created_at).toLocaleDateString("en-GB", {
              day: "2-digit", month: "short", year: "numeric",
            })
          : "—"}
      </td>

      {/* ACTIONS */}
      <td className="p-4 flex gap-2">
        <button
          onClick={handleEditClick}
          className="text-blue-500 text-lg hover:scale-110 transition"
          title="Edit"
        >
          <FaEdit />
        </button>
        <button
          onClick={handleDeactivateClick}
          className="text-red-500 text-xl hover:scale-110 transition"
          title="Delete"
        >
          <MdDeleteForever />
        </button>
      </td>

    </tr>
  );
};

export default StaffRow;
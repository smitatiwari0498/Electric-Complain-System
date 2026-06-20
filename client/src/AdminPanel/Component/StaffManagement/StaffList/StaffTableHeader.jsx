import { FaSort, FaSortUp, FaSortDown } from "react-icons/fa";

const StaffTableHeader = ({ sortConfig, onSort }) => {
  const getSortIcon = (columnKey) => {
    if (sortConfig.key !== columnKey) {
      return <FaSort className="inline ml-1 text-gray-400 text-xs" />;
    }
    return sortConfig.direction === "asc" ? (
      <FaSortUp className="inline ml-1 text-blue-600 text-xs" />
    ) : (
      <FaSortDown className="inline ml-1 text-blue-600 text-xs" />
    );
  };

  return (
    <thead>
      <tr className="bg-gray-50 text-left text-gray-600 text-sm">
        <th className="p-4">Sr No.</th>
        <th className="p-4 cursor-pointer" onClick={() => onSort("staff_id")}>
          ID {getSortIcon("staff_id")}
        </th>
        <th className="p-4 cursor-pointer" onClick={() => onSort("first_name")}>
          Full Name {getSortIcon("first_name")}
        </th>
        <th className="p-4">Mobile</th>
        <th className="p-4">Email</th>
        <th className="p-4 cursor-pointer" onClick={() => onSort("role_name")}>
          Role {getSortIcon("role_name")}
        </th>
        <th className="p-4 cursor-pointer" onClick={() => onSort("zone_name")}>
          Zone {getSortIcon("zone_name")}
        </th>
        <th className="p-4 cursor-pointer" onClick={() => onSort("is_available")}>
          Available {getSortIcon("is_available")}
        </th>
        <th className="p-4 cursor-pointer" onClick={() => onSort("created_at")}>
          Created {getSortIcon("created_at")}
        </th>
        <th className="p-4">Actions</th>
      </tr>
    </thead>
  );
};

export default StaffTableHeader;
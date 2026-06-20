import React from "react";
import { FaChevronRight, FaTimes } from "react-icons/fa";
import { Link } from "react-router-dom";

const ZoneCard = ({ zone, onRemove }) => {
  const isFull = zone.assigned.length >= zone.capacity;

  return (
    <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="font-bold text-gray-800">{zone.zone_name}</h3>
          <p className="text-xs text-gray-400">ID: {zone.zone_id}</p>
        </div>
        <p className={`text-sm font-bold ${isFull ? "text-red-500" : "text-blue-600"}`}>
          {zone.assigned.length} / {zone.capacity}
          {isFull && <span className="ml-1 text-xs">(Full)</span>}
        </p>
      </div>

      <div className="space-y-2">
        {zone.assigned.length === 0 ? (
          <p className="text-xs text-gray-400 text-center py-2">No staff assigned</p>
        ) : (
          zone.assigned.map((staff) => (
            <div
              key={staff.staff_id}
              className="flex justify-between items-center text-sm p-2 border-t border-gray-100"
            >
              <div>
                <span className="font-medium">
                  {staff.first_name} {staff.last_name}
                </span>
                <p className="text-xs text-gray-400">{staff.role_name}</p>
              </div>
              <button
                onClick={() => onRemove(staff)}
                className="text-red-400 hover:text-red-600"
              >
                <FaTimes size={12} />
              </button>
            </div>
          ))
        )}
      </div>

      <Link to={`/admin-dashboard/manageStaff/${zone.zone_id}`}>
        <button className="w-full mt-4 py-2.5 rounded-xl text-sm font-semibold bg-purple-600 text-white flex items-center justify-center gap-2 hover:bg-purple-800">
          Manage Assignments
          <FaChevronRight size={10} />
        </button>
      </Link>
    </div>
  );
};

export default ZoneCard;
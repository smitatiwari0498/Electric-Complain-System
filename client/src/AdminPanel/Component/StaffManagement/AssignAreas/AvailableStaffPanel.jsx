import React from "react";
import { FaChevronRight, FaUsers } from "react-icons/fa";
import { Link } from "react-router-dom";

const AvailableStaffPanel = ({ availableStaff, zones, onAssign }) => {
  return (
    <div className="lg:col-span-4 bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold flex items-center gap-2">
          <FaUsers className="text-blue-500" />
          Available Staff
        </h2>
        <span className="bg-blue-100 text-blue-600 text-xs px-2 py-1 rounded-full font-bold">
          {availableStaff.length}
        </span>
      </div>

      <div className="space-y-3">
        {availableStaff.length === 0 ? (
          <p className="text-sm text-gray-400 text-center py-4">
            All staff assigned
          </p>
        ) : (
          availableStaff.slice(0, 4).map((staff) => (
            <div
              key={staff.staff_id}
              className="p-3 border border-gray-200 rounded-xl shadow-sm"
            >
              <p className="text-sm font-bold">
                {staff.first_name} {staff.last_name}
              </p>
              <p className="text-xs text-gray-400">
                {staff.role_name} — #{staff.staff_id}
              </p>

              <div className="flex gap-2 mt-2 flex-wrap">
                {zones.map((zone) => {
                  const isFull = zone.assigned.length >= zone.capacity;
                  return (
                    <button
                      key={zone.zone_id}
                      onClick={() => !isFull && onAssign(staff, zone.zone_id)}
                      disabled={isFull}
                      className={`text-xs px-2 py-1 rounded-md ${
                        isFull
                          ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                          : "bg-purple-100 text-purple-700 hover:bg-purple-200"
                      }`}
                    >
                      {isFull ? `${zone.name} (Full)` : `+ ${zone.name}`}
                    </button>
                  );
                })}
              </div>
            </div>
          ))
        )}
      </div>

      <Link to="/admin-dashboard/manageStaff">
        <button className="w-full mt-4 py-2.5 rounded-xl text-sm font-semibold bg-purple-600 text-white flex items-center justify-center gap-2 hover:bg-purple-800">
          Show All
          <FaChevronRight size={10} />
        </button>
      </Link>
    </div>
  );
};

export default AvailableStaffPanel;
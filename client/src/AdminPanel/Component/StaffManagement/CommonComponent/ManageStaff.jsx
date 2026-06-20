import React, { useCallback, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { FaUserCircle, FaUsers, FaEdit, FaTimes } from "react-icons/fa";
import StaffDataEdit from "./StaffDataEdit.jsx";
import { ZONE_CONFIG, ROLE_CONFIG } from "../../../Data/Data.js";
import { getStaffFromStorage } from "../utils/staffStorage";

const ManageStaff = () => {
  const { zoneId } = useParams();

  const [staffMembers, setStaffMembers] = useState([]);
  const [visibleCount, setVisibleCount] = useState(6);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [selectedStaffId, setSelectedStaffId] = useState(null);

  const getZoneName = (id) => {
    const zone = ZONE_CONFIG.find((z) => z.id === id);
    return zone ? zone.name : "Not Assigned";
  };

  const getRoleName = (id) => {
    const role = ROLE_CONFIG.find((r) => r.id === id);
    return role ? role.name : id;
  };

  const releaseStaff = (staffId) => {
    const storedStaff = getStaffFromStorage();

    const updatedStaff = storedStaff.map((staff) =>
      staff.staff_id === staffId
        ? { ...staff, zone_id: "" }
        : staff
    );

    localStorage.setItem("staffData", JSON.stringify(updatedStaff));
    loadStaff();
  };

  const loadStaff = useCallback(() => {
    try {
      const storedStaff = JSON.parse(localStorage.getItem("staffData")) || [];

      const activeStaff = storedStaff.filter(
        (staff) => staff.status === "active" || staff.status === "Active"
      );

      if (zoneId) {
        const assignedStaff = activeStaff.filter(
          (staff) => staff.zone_id === zoneId
        );
        setStaffMembers(assignedStaff);
        return;
      }

      const zoneMap = {};

      ZONE_CONFIG.forEach((zone) => {
        zoneMap[zone.id] = { ...zone, assigned: [] };
      });

      const unassignedStaff = [];

      activeStaff.forEach((staff) => {
        const zone = zoneMap[staff.zone_id];

        if (!staff.zone_id || !zone) {
          unassignedStaff.push(staff);
          return;
        }

        if (zone.assigned.length < zone.capacity) {
          zone.assigned.push(staff);
        } else {
          unassignedStaff.push(staff);
        }
      });

      setStaffMembers(unassignedStaff);
    } catch {
      setStaffMembers([]);
    }
  }, [zoneId]);

  useEffect(() => {
    loadStaff();
  }, [loadStaff]);

  const handleReadMore = () => {
    setVisibleCount((prev) => prev + 6);
  };

  const openEditModal = (staffId) => {
    setSelectedStaffId(staffId);
    setIsEditOpen(true);
  };

  const closeEditModal = () => {
    setIsEditOpen(false);
    setSelectedStaffId(null);
  };

  const handleUpdate = () => {
    loadStaff();
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-800">
          {zoneId ? "Zone Staff" : "Available Staff"}
        </h1>

        <p className="text-gray-500 text-sm">
          {zoneId
            ? "Staff assigned to selected zone"
            : "Unassigned or zone-full staff members"}
        </p>
      </div>

      <div className="flex items-center justify-between bg-white p-4 rounded-2xl shadow-sm border border-gray-100 mb-6">
        <div className="flex items-center gap-3">
          <FaUsers className="text-purple-600 text-lg" />
          <span className="font-semibold text-gray-700">Total Staff</span>
        </div>

        <span className="bg-purple-100 text-purple-600 px-3 py-1 rounded-full text-sm font-bold">
          {staffMembers.length}
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {staffMembers.slice(0, visibleCount).map((staff) => (
          <div
            key={staff.staff_id}
            className="relative bg-white rounded-3xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition"
          >
            {zoneId && (
              <button
                onClick={() => releaseStaff(staff.staff_id)}
                className="absolute top-3 right-3 bg-red-500 hover:bg-red-600 text-white  rounded-full p-1 text-xs  flex items-center justify-center transition "
              >
                <FaTimes />
              </button>
            )}

            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 rounded-full bg-purple-50 flex items-center justify-center overflow-hidden">
                {staff.profile_photo ? (
                  <img
                    src={staff.profile_photo}
                    alt="Profile"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <FaUserCircle className="text-purple-400 text-4xl" />
                )}
              </div>

              <div>
                <h2 className="text-lg font-bold text-gray-800">
                  {staff.staff_first_name} {staff.staff_last_name}
                </h2>
                <p className="text-sm text-gray-500">
                  {getRoleName(staff.role_id)}
                </p>
              </div>
            </div>

            <hr className="my-4 border-gray-200" />

            <div className="space-y-2 text-sm text-gray-600">
              <p>
                <strong>Staff ID:</strong> {staff.staff_id}
              </p>

              <p>
                <strong>Mobile:</strong> {staff.staff_mob}
              </p>

              <p>
                <strong>Zone:</strong> {getZoneName(staff.zone_id)}
              </p>

              <p>
                <strong>Status:</strong>{" "}
                <span
                  className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                    staff.status === "active" || staff.status === "Active"
                      ? "bg-green-100 text-green-600"
                      : "bg-red-100 text-red-600"
                  }`}
                >
                  {staff.status}
                </span>
              </p>
            </div>

            <div className="flex justify-end mt-4">
              <button
                onClick={() => openEditModal(staff.staff_id)}
                className="flex items-center gap-2 px-4 py-2 text-xs font-semibold bg-purple-600 text-white rounded-xl hover:bg-purple-800"
              >
                <FaEdit />
                Edit
              </button>
            </div>
          </div>
        ))}
      </div>

      {visibleCount < staffMembers.length && (
        <div className="flex justify-center mt-8">
          <button
            onClick={handleReadMore}
            className="px-6 py-2.5 bg-purple-600 text-white rounded-xl text-sm font-semibold hover:bg-purple-800"
          >
            Read More
          </button>
        </div>
      )}

      <StaffDataEdit
        isOpen={isEditOpen}
        onClose={closeEditModal}
        complaintId={selectedStaffId}
        onUpdate={handleUpdate}
      />
    </div>
  );
};

export default ManageStaff;
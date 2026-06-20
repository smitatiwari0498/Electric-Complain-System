import React, { useMemo, useState, useEffect } from "react";
import axios from "axios";
import ConfirmModal from "../CommonComponent/ConfirmModal";
import AvailableStaffPanel from "./AvailableStaffPanel";
import ZoneCard from "./ZoneCard";

const AssignAreas = () => {
  const [staffList, setStaffList] = useState([]);
  const [zones, setZones]         = useState([]);
  const [confirmModal, setConfirmModal] = useState(null);
  const [loading, setLoading]     = useState(true);

  const token   = localStorage.getItem("token");
  const headers = { Authorization: `Bearer ${token}` };

  /* ===== FETCH ===== */
  const fetchData = async () => {
    try {
      setLoading(true);
      const [staffRes, zoneRes] = await Promise.all([
        axios.get("http://localhost:5000/staff/getAll",  { headers }),
        axios.get("http://localhost:5000/staff/zones",   { headers }),
      ]);
      setStaffList(staffRes.data);
      setZones(zoneRes.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  /* ===== ZONE MAP ===== */
  const { zoneData, availableStaff } = useMemo(() => {
    const zoneMap = {};

    zones.forEach((zone) => {
      zoneMap[zone.zone_id] = {
        ...zone,
        id:       zone.zone_id,
        name:     zone.zone_name,
        capacity: 5,
        assigned: [],
      };
    });

    const unassigned = [];

    staffList.forEach((staff) => {
      if (staff.role_name === "admin") return;

      const zone = zoneMap[staff.zone_id];

      if (!staff.zone_id || !zone) {
        unassigned.push(staff);
        return;
      }

      if (zone.assigned.length < zone.capacity) {
        zone.assigned.push(staff);
      } else {
        unassigned.push(staff);
      }
    });

    return {
      zoneData:      Object.values(zoneMap),
      availableStaff: unassigned,
    };
  }, [staffList, zones]);

  /* ===== ASSIGN ===== */
  const assignStaffToZone = (staff, zoneId) => {
    const zone = zoneData.find((z) => z.zone_id === zoneId);

    if (zone.assigned.length >= zone.capacity) {
      setConfirmModal({ type: "capacity", staff, zoneId });
      return;
    }

    setConfirmModal({ type: "assign", staff, zoneId });
  };

  const confirmAssign = async () => {
  const { staff, zoneId } = confirmModal;
  try {
    // role_id fetch karo roles se
    const rolesRes = await axios.get("http://localhost:5000/staff/roles", { headers });
    const role = rolesRes.data.find((r) => r.role_name === staff.role_name);

    await axios.put(
      `http://localhost:5000/staff/${staff.staff_id}`,
      {
        first_name:    staff.first_name,
        last_name:     staff.last_name,
        mobile_number: staff.mobile_number,
        email:         staff.email,
        role_id:       role?.role_id || staff.role_id, // ← FIX
        zone_id:       zoneId,
      },
      { headers }
    );
    await fetchData();
  } catch (err) {
    console.error(err);
  } finally {
    setConfirmModal(null);
  }
};

const confirmRemoveStaff = async () => {
  const { staff } = confirmModal;
  try {
    const rolesRes = await axios.get("http://localhost:5000/staff/roles", { headers });
    const role = rolesRes.data.find((r) => r.role_name === staff.role_name);

    await axios.put(
      `http://localhost:5000/staff/${staff.staff_id}`,
      {
        first_name:    staff.first_name,
        last_name:     staff.last_name,
        mobile_number: staff.mobile_number,
        email:         staff.email,
        role_id:       role?.role_id || staff.role_id, // ← FIX
        zone_id:       null,
      },
      { headers }
    );
    await fetchData();
  } catch (err) {
    console.error(err);
  } finally {
    setConfirmModal(null);
  }
};

  /* ===== REMOVE ===== */
  const askRemoveStaff = (staff) => {
    setConfirmModal({ type: "remove", staff });
  };

 

  if (loading) {
    return (
      <div className="flex justify-center items-center py-16">
        <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <AvailableStaffPanel
          availableStaff={availableStaff}
          zones={zoneData}
          onAssign={assignStaffToZone}
        />

        <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-4">
          {zoneData.map((zone) => (
            <ZoneCard key={zone.zone_id} zone={zone} onRemove={askRemoveStaff} />
          ))}
        </div>
      </div>

      {confirmModal && (
        <ConfirmModal
          title={
            confirmModal.type === "remove"   ? "Remove Staff"      :
            confirmModal.type === "capacity" ? "Zone Full"         : "Assign Staff"
          }
          message={
            confirmModal.type === "remove"   ? "Remove this staff from zone?" :
            confirmModal.type === "capacity" ? "Zone is full (5/5). Cannot assign more staff." :
            `Assign ${confirmModal.staff.first_name} to this zone?`
          }
          onCancel={() => setConfirmModal(null)}
          onConfirm={
            confirmModal.type === "remove" ? confirmRemoveStaff :
            confirmModal.type === "capacity" ? () => setConfirmModal(null) :
            confirmAssign
          }
        />
      )}
    </div>
  );
};

export default AssignAreas;
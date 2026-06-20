import { useState, useEffect } from "react";
import axios from "axios";

const createInitialFormState = () => ({
  first_name:    "",
  last_name:     "",
  mobile_number: "",
  email:         "",
  zone_id:       "",
  role_id:       "",
});

const StaffDataEdit = ({ isOpen, onClose, staffId, onUpdate }) => {
  const [formData, setFormData] = useState(createInitialFormState);
  const [roles, setRoles]       = useState([]);
  const [zones, setZones]       = useState([]);
  const [loading, setLoading]   = useState(false);

  const token   = localStorage.getItem("token");
  const headers = { Authorization: `Bearer ${token}` };

  /* ===== ROLES & ZONES FETCH ===== */
  useEffect(() => {
    axios.get("http://localhost:5000/staff/roles", { headers })
      .then(({ data }) => setRoles(data));

    axios.get("http://localhost:5000/staff/zones", { headers })
      .then(({ data }) => setZones(data));
  }, []);

  /* ===== STAFF DATA PREFILL ===== */
  useEffect(() => {
    if (!staffId || !isOpen) return;

    axios.get("http://localhost:5000/staff/getAll", { headers })
      .then(({ data }) => {
        const staff = data.find((s) => s.staff_id === staffId);
        if (!staff) return;

        setFormData({
          first_name:    staff.first_name    || "",
          last_name:     staff.last_name     || "",
          mobile_number: staff.mobile_number || "",
          email:         staff.email         || "",
          zone_id:       staff.zone_id       || "",
          role_id:       staff.role_id       || "",
        });
      });
  }, [staffId, isOpen]);

  const handleInputChange = ({ target: { name, value } }) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      await axios.put(
        `http://localhost:5000/staff/${staffId}`,
        formData,
        { headers }
      );
      onUpdate?.();
      onClose?.();
    } catch (err) {
      alert(err.response?.data?.message || "Update failed");
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white w-screen max-w-lg rounded-2xl shadow-xl overflow-hidden">

        <div className="bg-blue-600 text-white text-center py-4 text-xl font-bold">
          Edit Staff Details
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-4">

          {/* STAFF ID — readonly */}
          <div>
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
              Staff ID
            </label>
            <input
              type="text"
              value={`#${staffId}`}
              disabled
              className="w-full border border-gray-200 rounded-xl px-4 py-3 bg-gray-50 text-gray-500 text-sm font-semibold"
            />
          </div>

          {/* NAME */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-gray-700">First Name</label>
              <input
                type="text"
                name="first_name"
                value={formData.first_name}
                onChange={handleInputChange}
                className="w-full border border-gray-300 rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-blue-200 outline-none"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700">Last Name</label>
              <input
                type="text"
                name="last_name"
                value={formData.last_name}
                onChange={handleInputChange}
                className="w-full border border-gray-300 rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-blue-200 outline-none"
              />
            </div>
          </div>

          {/* MOBILE */}
          <div>
            <label className="text-sm font-medium text-gray-700">Mobile</label>
            <input
              type="text"
              name="mobile_number"
              maxLength={15}
              value={formData.mobile_number}
              onChange={handleInputChange}
              className="w-full border border-gray-300 rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-blue-200 outline-none"
            />
          </div>

          {/* EMAIL */}
          <div>
            <label className="text-sm font-medium text-gray-700">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              className="w-full border border-gray-300 rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-blue-200 outline-none"
            />
          </div>

          {/* ZONE */}
          <div>
            <label className="text-sm font-medium text-gray-700">Assign Area/Zone</label>
            <select
              name="zone_id"
              value={formData.zone_id}
              onChange={handleInputChange}
              className="w-full border border-gray-300 rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-blue-200 outline-none bg-white"
            >
              <option value="">Select Zone</option>
              {zones.map((z) => (
                <option key={z.zone_id} value={z.zone_id}>
                  {z.zone_name}
                </option>
              ))}
            </select>
          </div>

          {/* ROLE */}
          <div>
            <label className="text-sm font-medium text-gray-700">Staff Role</label>
            <select
              name="role_id"
              value={formData.role_id}
              onChange={handleInputChange}
              className="w-full border border-gray-300 rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-blue-200 outline-none bg-white"
            >
              <option value="">Select Role</option>
              {roles.map((r) => (
                <option key={r.role_id} value={r.role_id}>
                  {r.role_name}
                </option>
              ))}
            </select>
          </div>

          {/* BUTTONS */}
          <div className="flex justify-end gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="bg-gray-100 text-gray-700 px-6 py-2.5 rounded-xl text-sm font-semibold hover:bg-gray-200 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="bg-green-600 text-white px-6 py-2.5 rounded-xl text-sm font-semibold hover:bg-green-700 transition disabled:opacity-60"
            >
              {loading ? "Updating..." : "Update Details"}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};

export default StaffDataEdit;
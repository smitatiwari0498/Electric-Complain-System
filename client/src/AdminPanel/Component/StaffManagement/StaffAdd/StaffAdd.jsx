import { useState, useRef, useEffect } from "react";
import { FiSend, FiUploadCloud } from "react-icons/fi";
import axios from "axios";

const InputField = ({ label, error, ...props }) => (
  <div className="flex flex-col gap-1.5">
    <label className="text-sm font-medium text-gray-700">{label}</label>
    <input
      {...props}
      className={`border ${
        error ? "border-red-500" : "border-gray-200"
      } rounded-xl p-3 text-sm outline-none focus:ring-2 focus:ring-blue-500`}
    />
    {error && <p className="text-xs text-red-500">{error}</p>}
  </div>
);

const SelectField = ({ label, name, options, value, onChange, error }) => (
  <div className="flex flex-col gap-1.5">
    <label className="text-sm font-medium text-gray-700">{label}</label>
    <select
      name={name}
      value={value}
      onChange={onChange}
      className={`border ${
        error ? "border-red-500" : "border-gray-200"
      } rounded-xl p-3 text-sm outline-none focus:ring-2 focus:ring-blue-500 bg-white`}
    >
      <option value="">Select {label}</option>
      {options.map((option) => (
        <option key={option.id} value={option.id}>
          {option.name}
        </option>
      ))}
    </select>
    {error && <p className="text-xs text-red-500">{error}</p>}
  </div>
);

const createInitialFormState = () => ({
  first_name:    "",
  last_name:     "",
  mobile_number: "",
  email:         "",
  password:      "",
  role_id:       "",
  zone_id:       "",
});

const StaffAdd = ({ onClose, onSuccess }) => {
  const [formData, setFormData] = useState(createInitialFormState);
  const [errors, setErrors]     = useState({});
  const [roles, setRoles]       = useState([]);
  const [zones, setZones]       = useState([]);
  const [loading, setLoading]   = useState(false);
  const fileInputRef            = useRef(null);
  const [selectedFile, setSelectedFile] = useState(null);

  const token = localStorage.getItem("token");
  const headers = { Authorization: `Bearer ${token}` };

  useEffect(() => {
    // Roles aur Zones fetch karo
    axios.get("http://localhost:5000/staff/roles", { headers })
      .then(({ data }) => setRoles(data.map((r) => ({ id: r.role_id, name: r.role_name }))));

    axios.get("http://localhost:5000/staff/zones", { headers })
      .then(({ data }) => setZones(data.map((z) => ({ id: z.zone_id, name: z.zone_name }))));
  }, []);

  const validateField = (name, value) => {
    let message = "";

    if (!value) message = "This field is required";

    if ((name === "first_name" || name === "last_name") && value && !/^[A-Z]/.test(value)) {
      message = "First letter must be capital";
    }

    if (name === "mobile_number" && value) {
      if (/[^0-9]/.test(value)) message = "Numbers only";
      else if (value.length !== 10) message = "Must be 10 digits";
    }

    setErrors((prev) => ({ ...prev, [name]: message }));
  };

  const handleChange = ({ target: { name, value } }) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
    validateField(name, value);
  };

  const generatePassword = () => {
    if (!formData.first_name) {
      alert("Please enter First Name first");
      return;
    }
    const prefix = formData.first_name.slice(0, 3).toUpperCase();
    const randomNumber = Math.floor(1000 + Math.random() * 9000);
    setFormData((prev) => ({ ...prev, password: `${prefix}@${randomNumber}` }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !formData.first_name ||
      !formData.mobile_number ||
      !formData.role_id ||
      !formData.zone_id ||
      !formData.password
    ) {
      alert("Please fill all required fields");
      return;
    }

    try {
      setLoading(true);
      await axios.post(
        "http://localhost:5000/staff/insert",
        formData,
        { headers }
      );

      alert("Staff Added Successfully");
      setFormData(createInitialFormState());
      setSelectedFile(null);
      setErrors({});
      onSuccess?.(); // parent ko refresh signal
      onClose?.();
    } catch (err) {
      alert(err.response?.data?.message || "Server Error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 mt-6">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl font-bold text-gray-900">Add New Staff</h2>
        {onClose && (
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            Cancel
          </button>
        )}
      </div>

      <form onSubmit={handleSubmit}>
        <div className="mb-8">
          <div className="bg-indigo-700 text-white rounded-xl p-4 font-semibold mb-6">
            Registration & Area Mapping
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            <SelectField
              label="Assign Area/Zone *"
              name="zone_id"
              options={zones}
              value={formData.zone_id}
              onChange={handleChange}
              error={errors.zone_id}
            />

            <SelectField
              label="Staff Role *"
              name="role_id"
              options={roles}
              value={formData.role_id}
              onChange={handleChange}
              error={errors.role_id}
            />

            <InputField
              label="First Name *"
              name="first_name"
              value={formData.first_name}
              onChange={handleChange}
              error={errors.first_name}
            />

            <InputField
              label="Last Name"
              name="last_name"
              value={formData.last_name}
              onChange={handleChange}
              error={errors.last_name}
            />

            <InputField
              label="Mobile *"
              name="mobile_number"
              maxLength={10}
              value={formData.mobile_number}
              onChange={handleChange}
              error={errors.mobile_number}
            />

            <InputField
              label="Email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              error={errors.email}
            />

            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-gray-700">Password *</label>
              <div className="flex border border-gray-200 rounded-xl overflow-hidden">
                <input
                  name="password"
                  type="text"
                  value={formData.password}
                  readOnly
                  placeholder="Generate Password"
                  className="grow p-3 text-sm bg-gray-50 outline-none"
                />
                <button
                  type="button"
                  onClick={generatePassword}
                  className="px-4 py-2 bg-blue-500 text-white text-sm hover:bg-blue-600 transition"
                >
                  Generate
                </button>
              </div>
            </div>

            <div
              className="md:col-span-2 border-2 border-dashed border-gray-300 rounded-2xl p-6 flex flex-col items-center justify-center gap-3 text-gray-500 hover:border-blue-400 cursor-pointer"
              onClick={() => fileInputRef.current?.click()}
            >
              <input
                type="file"
                ref={fileInputRef}
                onChange={(e) => setSelectedFile(e.target.files[0])}
                className="hidden"
                accept="image/*"
              />
              <FiUploadCloud size={30} />
              <p className="text-sm">
                {selectedFile ? selectedFile.name : "Upload Profile Photo"}
              </p>
            </div>

          </div>
        </div>

        <div className="flex justify-end gap-4 mt-10 border-t border-gray-200 pt-6">
          <button
            type="submit"
            disabled={loading}
            className="flex items-center gap-2 px-8 py-3 rounded-xl text-sm font-semibold text-white bg-indigo-700 hover:bg-indigo-800 transition shadow-lg shadow-indigo-200 disabled:opacity-60"
          >
            <FiSend size={18} />
            {loading ? "Adding..." : "Add Staff Member"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default StaffAdd;
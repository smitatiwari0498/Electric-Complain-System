// ================= StaffLogin.jsx =================
import { useState } from "react";
import { IoEye, IoEyeOff } from "react-icons/io5";
import { MdOutlineArrowDropDown } from "react-icons/md";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const StaffLogin = ({ setIsLoggedIn }) => {
  const navigate = useNavigate();

  const [selectedRole, setSelectedRole] = useState("admin");
  const [staffIdentifier, setStaffIdentifier] = useState("");
  const [userPassword, setUserPassword] = useState("");
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    setErrorMessage("");
    setSuccessMessage("");

    // Validation
    if (selectedRole === "admin" && !userPassword) {
      setErrorMessage("Password required");
      return;
    }

    if (
      selectedRole === "staff" &&
      (!staffIdentifier || !userPassword)
    ) {
      setErrorMessage("Staff ID and Password required");
      return;
    }

    setLoading(true);

    try {
      // ================= Admin Login =================
      if (selectedRole === "admin") {
        const { data } = await axios.post(
          "http://localhost:5000/staff/admin/login",
          {
            password: userPassword,
          }
        );

        console.log("API Response:", data);

        localStorage.setItem("token", data.token);
        localStorage.setItem("role", data.admin.role);
        localStorage.setItem("staff_id", data.admin.staff_id);

        setSuccessMessage("Login Successful");

        navigate("/admin-dashboard", {
          replace: true,
        });

        return;
      }

      // ================= Staff Login =================
      const response = await axios.post(
        "http://localhost:5000/staff/staff/login",
        {
          staff_id: staffIdentifier,
          password: userPassword,
        }
      );

      const { token, staff } = response.data;

      localStorage.setItem("token", token);
      localStorage.setItem("role", staff.role);
      localStorage.setItem("staff_id", staff.staff_id);

      setSuccessMessage("Staff Login Successful");

      navigate("/staff-dashboard", {
        replace: true,
      });
    } catch (err) {
      console.log("Full error:", err);
      console.log("Response:", err.response);
      console.log("Status:", err.response?.status);
      console.log("Data:", err.response?.data);

      setErrorMessage(
        err.response?.data?.message || "Server error. Try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <label className="text-xs font-semibold mb-1">Role</label>

      <div className="relative mb-4">
        <select
          value={selectedRole}
          onChange={(e) => setSelectedRole(e.target.value)}
          className="w-full border border-slate-300 rounded-lg px-3 py-2 pr-10 appearance-none"
        >
          <option value="admin">Admin</option>
          <option value="staff">Staff</option>
        </select>

        <span className="absolute right-3 top-1/2 -translate-y-1/2">
          <MdOutlineArrowDropDown className="text-2xl" />
        </span>
      </div>

      {selectedRole === "staff" && (
        <>
          <label className="text-xs font-semibold mb-1">
            Staff ID
          </label>

          <input
            type="text"
            value={staffIdentifier}
            onChange={(e) => setStaffIdentifier(e.target.value)}
            className="border border-slate-300 rounded-lg px-3 py-2 mb-4 w-full"
          />
        </>
      )}

      <label className="text-xs font-semibold mb-1">
        Password
      </label>

      <div className="flex items-center border border-slate-300 rounded-lg px-3 py-2 mb-2">
        <input
          type={isPasswordVisible ? "text" : "password"}
          value={userPassword}
          onChange={(e) => setUserPassword(e.target.value)}
          className="flex-1 outline-none"
        />

        <button
          type="button"
          onClick={() =>
            setIsPasswordVisible((prev) => !prev)
          }
          className="ml-2 text-xl"
        >
          {isPasswordVisible ? <IoEye /> : <IoEyeOff />}
        </button>
      </div>

      {errorMessage && (
        <p className="text-red-500 text-xs mb-3">
          {errorMessage}
        </p>
      )}

      <button
        type="button"
        onClick={handleLogin}
        disabled={loading}
        className="w-full py-4 mt-3 rounded-lg text-sm font-bold bg-blue-600 text-white disabled:opacity-50"
      >
        {loading ? "Logging in..." : "Login"}
      </button>

      {successMessage && (
        <p className="text-green-600 text-sm font-bold mt-4">
          {successMessage}
        </p>
      )}
    </>
  );
};

export default StaffLogin;
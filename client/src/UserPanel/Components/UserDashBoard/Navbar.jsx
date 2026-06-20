// Navbar.jsx
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useState } from "react";
import {
  FaHome,
  FaFileAlt,
  FaSearch,
  FaUser,
  FaSignOutAlt,
  FaClipboardList,
  FaBars,
  FaBell,
  FaTimes,
} from "react-icons/fa";
import { useUser } from "../../UserDashboardContext/UserProvider";

const SidebarLink = ({ to, icon, label, onClick }) => (
  <NavLink
    to={to}
    onClick={onClick}
    className={({ isActive }) =>
      `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
        isActive
          ? "bg-blue-600 text-white shadow-lg shadow-blue-900/20"
          : "text-blue-700 hover:bg-blue-600 hover:text-white"
      }`
    }
  >
    <span className="text-lg">{icon}</span>
    <span>{label}</span>
  </NavLink>
);

const Navbar = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const navigate = useNavigate();
  const { user } = useUser();

  return (
    <div className="flex min-h-screen w-full bg-[#F4F7FE] overflow-x-hidden">
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden backdrop-blur-sm"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      <aside
        className={`fixed md:sticky top-0 left-0 z-50 h-screen w-64 bg-white transition-transform duration-300 ease-in-out shrink-0 ${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        }`}
      >
        <div className="h-19.75 border-e border-blue-400 flex items-center bg-blue-700/80 justify-between px-6 border-b ">
          <div className="flex items-center gap-3 ">
            <div className="w-10 h-10 rounded-full bg-yellow-400 text-blue-900 flex items-center justify-center font-bold">
              ECO
            </div>
            <span className="text-white font-bold text-xl tracking-wide">
              Electric CMS
            </span>
          </div>
          <button
            onClick={() => setIsSidebarOpen(false)}
            className="md:hidden text-white text-xl"
          >
            <FaTimes />
          </button>
        </div>

        <nav className="flex flex-col gap-2 p-4 mt-4">
          <SidebarLink to="/dashboard" icon={<FaHome />} label="Dashboard" />
          <SidebarLink
            to="complaintForm"
            icon={<FaClipboardList />}
            label="Register Complaint"
          />
          <SidebarLink
            to="myComplaints"
            icon={<FaFileAlt />}
            label="My Complaints"
          />
          <SidebarLink
            to="trackComplaint"
            icon={<FaSearch />}
            label="Track Complaint"
          />
          <SidebarLink to="profile" icon={<FaUser />} label="Profile" />

          <button
            onClick={() => navigate("/userAdminLogin")}
            className="flex items-center gap-3 px-4 py-3 mt-10 rounded-xl text-sm font-medium text-red-400 hover:bg-red-500/10 transition-all"
          >
            <FaSignOutAlt className="text-lg" />
            <span>Logout</span>
          </button>
        </nav>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-17 w-full flex items-center justify-between px-4 md:px-8 bg-blue-700/80 backdrop-blur-md sticky top-0 z-30 border-b border-gray-100">
          <div className="flex items-center gap-1">
            <button
              onClick={() => setIsSidebarOpen(true)}
              className="md:hidden p-2 text-gray-600 hover:bg-gray-100 rounded-lg"
            >
              <FaBars size={22} />
            </button>

            {/* Welcome Text */}
            <h1 className="text-xl sm:text-3xl font-semibold text-white">
              Hello! Welcome to ECO
            </h1>
          </div>

          <div className="flex items-center gap-4 md:gap-6">
            <div className="p-2 text-white hover:bg-white hover:text-blue-700 rounded-full cursor-pointer relative">
              <FaBell size={23} />
              <span className="absolute -top-1 -right-1 min-w-5 h-5 bg-red-500 text-white text-[10px] font-bold rounded-full border-2 border-white flex items-center justify-center ">
                14
              </span>
            </div>

            <div className="flex items-center gap-3 pl-4 border-l border-gray-200">
              <div className="text-right hidden lg:block">
                <p className="text-md font-bold text-white leading-none">
                  {user?.name}
                </p>
                <p className="text-[10px] text-white font-bold uppercase mt-1">
                  Consumer
                </p>
              </div>
              <img
                src={user?.image || "/Profile.webp"}
                alt="User"
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = "/Profile.webp";
                }}
                className="w-10 h-10 rounded-full border-2 border-blue-50 "
              />
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 ">
          <div className="max-w-400 mx-auto animate-fadeIn">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default Navbar;

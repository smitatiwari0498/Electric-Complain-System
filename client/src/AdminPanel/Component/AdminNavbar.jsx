// Navbar.jsx
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useState } from "react";
import {
  FaHome,
  FaUsers,
  FaUserCog,
  FaClipboardList,
  FaMapMarkedAlt,
  FaChartPie,
  FaHistory,
  FaCog,
  FaUser,
  FaSignOutAlt,
  FaBars,
  FaBell,
  FaTimes,
  FaSearch,
} from "react-icons/fa";

const SidebarNavItem = ({ path, icon, label, onClick }) => (
  <NavLink
    to={path}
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

const AdminNavbar = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();

  const navItems = [
    { path: "/admin-dashboard", icon: <FaHome />, label: "Dashboard" },
    { path: "staffManagement", icon: <FaUserCog />, label: "Staff Management" },
    { path: "userManagement", icon: <FaUsers />, label: "User Management" },
    { path: "complaintManagement", icon: <FaClipboardList />, label: "Complaint Management" },
    { path: "settings", icon: <FaCog />, label: "Settings" },
    { path: "profile", icon: <FaUser />, label: "Profile" },
  ];

  return (
    <div className="flex min-h-screen w-full bg-[#F4F7FE] overflow-x-hidden">
      {/* Mobile Sidebar Backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden backdrop-blur-sm"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed md:sticky top-0 left-0 z-50 h-screen w-64 bg-white transition-transform duration-300 ease-in-out shrink-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        }`}
      >
        <div className="h-19.75 border-e border-blue-400 flex items-center bg-blue-700/80 justify-between px-6 border-b">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-yellow-400 text-blue-900 flex items-center justify-center font-bold">
              ECO
            </div>
            <span className="text-white font-bold text-xl tracking-wide">
              Electric CMS
            </span>
          </div>

          <button
            onClick={() => setSidebarOpen(false)}
            className="md:hidden text-white text-xl"
          >
            <FaTimes />
          </button>
        </div>

        <nav className="flex flex-col gap-2 p-4 mt-4">
          {navItems.map((item, index) => (
            <SidebarNavItem key={index} {...item} onClick={() => setSidebarOpen(false)} />
          ))}

          <button
            onClick={() => navigate("/userAdminLogin")}
            className="flex items-center gap-3 px-4 py-3 mt-10 rounded-xl text-sm font-medium text-red-400 hover:bg-red-500/10 transition-all"
          >
            <FaSignOutAlt className="text-lg" />
            <span>Logout</span>
          </button>
        </nav>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-17 w-full flex items-center justify-between px-4 md:px-8 bg-blue-700/80 backdrop-blur-md sticky top-0 z-30 border-b border-gray-100">
          <div className="flex items-center gap-1">
            <button
              onClick={() => setSidebarOpen(true)} // <-- FIX: Changed from setIsSidebarOpen
              className="md:hidden p-2 text-white hover:bg-white/10 rounded-lg"
            >
              <FaBars size={22} />
            </button>

            {/* Welcome Text */}
            <h1 className="text-xl sm:text-3xl font-semibold text-white">
              Hello! Welcome to ECO
            </h1>
          </div>

          <div className="flex items-center gap-4 md:gap-6">
            <div className="p-2 text-white hover:bg-white/10 rounded-full cursor-pointer relative">
              <FaBell size={23} />
              <span className="absolute -top-1 -right-1 min-w-5 h-5 bg-red-500 text-white text-[10px] font-bold rounded-full border-2 border-white flex items-center justify-center ">
                14
              </span>
            </div>

            <div className="flex items-center gap-3 pl-4 border-l border-white/20">
              <div className="text-right hidden lg:block">
                <p className="text-md font-bold text-white leading-none">
                  Admin
                </p>
                <p className="text-[10px] text-white font-bold uppercase mt-1">
                  Super Admin
                </p>
              </div>
              <img
                src="/Profile.webp"
                alt="User"
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = "/Profile.webp";
                }}
                className="w-10 h-10 rounded-full border-2 border-white/50"
              />
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-4 md:p-6">
          <div className="max-w-7xl mx-auto animate-fadeIn">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default AdminNavbar;
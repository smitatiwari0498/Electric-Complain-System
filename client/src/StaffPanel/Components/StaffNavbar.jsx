import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useState } from "react";
import {
  FaHome,
  FaClipboardList,
  FaCheckCircle,
  FaUser,
  FaSignOutAlt,
  FaBars,
  FaBell,
  FaTimes,
} from "react-icons/fa";

/* ================= Sidebar Item ================= */
const SidebarItem = ({ to, icon, label, onClick }) => (
  <NavLink
    to={to}
    onClick={onClick}
    className={({ isActive }) =>
      `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
        isActive
          ? "bg-blue-600 text-white shadow-md"
          : "text-blue-700 hover:bg-blue-600 hover:text-white"
      }`
    }
  >
    <span className="text-lg">{icon}</span>
    <span>{label}</span>
  </NavLink>
);

/* ================= Staff Navbar ================= */
const StaffNavbar = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const navigate = useNavigate();

  const navItems = [
    { to: "/staff-dashboard", icon: <FaHome />, label: "Dashboard" },
    {
      to: "assigned-complaints",
      icon: <FaClipboardList />,
      label: "Assigned Complaints",
    },
    { to: "profile", icon: <FaUser />, label: "Profile" },
  ];

  return (
    <div className="flex min-h-screen w-full bg-[#F4F7FE] overflow-hidden">
      {/* ================= Mobile Overlay ================= */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 md:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* ================= Sidebar ================= */}
      <aside
        className={`fixed md:sticky top-0 left-0 z-50 h-screen w-64 bg-white transition-transform duration-300 ${
          isSidebarOpen
            ? "translate-x-0"
            : "-translate-x-full md:translate-x-0"
        }`}
      >
        {/* Logo */}
        <div className="flex items-center justify-between px-5 py-4 bg-blue-700 text-white">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-yellow-400 text-blue-900 flex items-center justify-center font-bold">
              ECO
            </div>
            <span className="font-semibold text-lg">Staff Panel</span>
          </div>

          <button
            onClick={() => setIsSidebarOpen(false)}
            className="md:hidden text-xl"
          >
            <FaTimes />
          </button>
        </div>

        {/* Menu */}
        <nav className="flex flex-col gap-2 p-4">
          {navItems.map((item, index) => (
            <SidebarItem
              key={index}
              {...item}
              onClick={() => setIsSidebarOpen(false)}
            />
          ))}

          {/* Logout */}
          <button
            onClick={() => navigate("/userAdminLogin")}
            className="flex items-center gap-3 px-4 py-3 mt-8 rounded-xl text-sm font-medium text-red-500 hover:bg-red-100"
          >
            <FaSignOutAlt className="text-lg" />
            <span>Logout</span>
          </button>
        </nav>
      </aside>

      {/* ================= Main Section ================= */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <header className="flex items-center justify-between px-4 md:px-8 py-3 bg-blue-700 text-white sticky top-0 z-30">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsSidebarOpen(true)}
              className="md:hidden p-2 rounded-lg hover:bg-white/10"
            >
              <FaBars size={20} />
            </button>

            <h1 className="text-lg md:text-2xl font-semibold">
              Welcome Staff Panel
            </h1>
          </div>

          {/* Right */}
          <div className="flex items-center gap-4">
            {/* Notification */}
            <div className="relative p-2 rounded-full hover:bg-white/10 cursor-pointer">
              <FaBell size={20} />
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-[10px] rounded-full flex items-center justify-center font-bold">
                5
              </span>
            </div>

            {/* Profile */}
            <div className="flex items-center gap-3 border-l border-white/30 pl-3">
              <div className="hidden md:block text-right">
                <p className="text-sm font-semibold">Staff</p>
                <p className="text-xs opacity-80">Field Officer</p>
              </div>

              <img
                src="/Profile.webp"
                alt="profile"
                className="w-9 h-9 rounded-full border border-white/50"
              />
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 p-4 md:p-6">
          <div className="max-w-7xl mx-auto">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default StaffNavbar;

import { useState, useEffect } from "react";
import { FiUsers, FiPlusSquare, FiEdit2, FiBarChart2 } from "react-icons/fi";
import axios from "axios";
import StaffAdd from "../Component/StaffManagement/StaffAdd/StaffAdd";
import StaffList from "../Component/StaffManagement/StaffList/StaffList";
import AssignAreas from "../Component/StaffManagement/AssignAreas/AssignAreas";
import StaffPerformance from "../Component/StaffManagement/StaffPerformance/StaffPerformance.jsx";

const CircularProgress = ({ percentage, color }) => {
  const radius = 32;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (Math.abs(percentage) / 100) * circumference;

  return (
    <div className="relative flex items-center justify-center w-12 h-12 shadow-xl rounded-full">
      <svg className="w-full h-full -rotate-90" viewBox="0 0 80 80">
        <circle cx="40" cy="40" r={radius} fill="none" strokeWidth="8" stroke="#e5e7eb" />
        <circle
          cx="40" cy="40" r={radius} fill="none"
          stroke={color} strokeWidth="8"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          className="transition-all duration-500 ease-out"
        />
      </svg>
      <div className={`absolute text-[10px] font-semibold ${percentage >= 0 ? "text-gray-900" : "text-red-500"}`}>
        {percentage >= 0 ? "+" : ""}{percentage}%
      </div>
    </div>
  );
};

const StaffManagement = () => {
  const [activeTab, setActiveTab] = useState("list");
  const [staffData, setStaffData] = useState([]);

  const token   = localStorage.getItem("token");
  const headers = { Authorization: `Bearer ${token}` };

  /* ===== FETCH STAFF FROM DB ===== */
  const fetchStaff = async () => {
    try {
      const { data } = await axios.get(
        "http://localhost:5000/staff/getAll",
        { headers }
      );
      setStaffData(data);
    } catch (err) {
      console.error("Staff fetch error:", err);
    }
  };

  useEffect(() => {
    fetchStaff();
  }, [activeTab]);

  /* ===== DYNAMIC CARDS ===== */
  const staffCards = [
    {
      id:         "list",
      title:      "Staff List",
      subtitle:   "No. Of Staff",
      icon:       FiUsers,
      count:      staffData.length,
      percentage: 22,
      color:      "#3b82f6",
    },
    {
      id:         "add",
      title:      "Staff Add",
      subtitle:   "Manage Staff",
      icon:       FiEdit2,
      count:      staffData.filter((s) => s.role_name?.toLowerCase() !== "admin").length,
      percentage: 5,
      color:      "#8b5cf6",
    },
    {
      id:         "assign",
      title:      "Assign Areas",
      subtitle:   "Area Mapping",
      icon:       FiPlusSquare,
      count:      staffData.filter((s) => s.zone_name).length,
      percentage: -2,
      color:      "#a855f7",
    },
    {
      id:         "performance",
      title:      "Performance",
      subtitle:   "Available Staff",
      icon:       FiBarChart2,
      count:      staffData.filter((s) => s.is_available).length,
      percentage: 10,
      color:      "#22c55e",
    },
  ];

  const renderActiveContent = () => {
    switch (activeTab) {
      case "list":
        return <StaffList onRefresh={fetchStaff} />;
      case "add":
        return <StaffAdd onSuccess={() => { fetchStaff(); setActiveTab("list"); }} />;
      case "assign":
        return <AssignAreas />;
      case "performance":
        return (
          <StaffPerformance
            staff={staffData}
            totalCount={staffData.length}
            activeCount={staffData.filter((s) => s.is_available).length}
          />
        );
      default:
        return <StaffList onRefresh={fetchStaff} />;
    }
  };

  return (
    <div className="p-6 bg-[#F3F4F6] min-h-screen font-sans">

      {/* TOP CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {staffCards.map((card) => {
          const Icon     = card.icon;
          const isActive = activeTab === card.id;

          return (
            <div
              key={card.id}
              onClick={() => setActiveTab(card.id)}
              className={`relative bg-white rounded-[28px] px-5 py-3 cursor-pointer overflow-hidden transition-shadow ${
                isActive
                  ? "ring-[3px] ring-blue-600 shadow-lg"
                  : "border border-gray-100 shadow-sm hover:shadow-md"
              }`}
            >
              {!isActive && (
                <div className="absolute right-0 top-1/2 -translate-y-1/2 h-[40%] w-3 bg-blue-600 rounded-l-full" />
              )}

              <div className="relative z-10">
                <div className="flex justify-between items-start mb-6">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-gray-50 border border-gray-100 shadow-md">
                    <Icon size={20} className="text-blue-600" />
                  </div>
                  <div className="scale-110">
                    <CircularProgress percentage={card.percentage} color="#2563eb" />
                  </div>
                </div>

                <div className="space-y-1">
                  <p className="text-[16px] font-bold text-gray-500">{card.title}</p>
                  <div className="flex items-center gap-2">
                    <h3 className="text-3xl font-bold text-gray-900">{card.count}</h3>
                    <span className="text-sm font-medium text-gray-400">— {card.subtitle}</span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* MAIN CONTENT */}
      <div className="mt-6 bg-white rounded-3xl overflow-hidden shadow-sm">
        {renderActiveContent()}
      </div>

    </div>
  );
};

export default StaffManagement;
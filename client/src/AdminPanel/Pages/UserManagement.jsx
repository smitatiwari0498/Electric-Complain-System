import { useState, useEffect } from "react";
import { FiPlusSquare, FiEdit2 } from "react-icons/fi";

import UserList from "../Component/UserManagementAdminPortal/UserList/UserList.jsx";
import UserComplain from "../Component/UserManagementAdminPortal/UserComplaints/UserComplain.jsx";
import axios from "axios";

const UserManagement = () => {
  const [activeTab, setActiveTab] = useState("userList");
  const [userData, setUserData] = useState([]);
  const [complaints, setComplaints] = useState([]);
  const token = localStorage.getItem("token");
 const getComplaints = async () => {
    try {
      const { data } = await axios.get(
        "http://localhost:5000/admin/getAll",
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setComplaints(data);
      console.log(data);
    } catch (err) {
      if (err.response?.status === 401) {
        localStorage.removeItem("token");
        localStorage.removeItem("role");
        localStorage.removeItem("staff_id");
        window.location.href = "/userAdminLogin";
      }
      console.log(err);
    }
  };
  const fetchStaff = async () => {
      try {
        const { data } = await axios.get(
          "http://localhost:5000/admin/getUserList",
          { headers: { Authorization: `Bearer ${token}` }  }
        );
        setUserData(data);
        console.log(data);
      } catch (err) {
        console.error("Staff fetch error:", err);
      }
    };
  
  useEffect(() => {
    fetchStaff();
   getComplaints();
  }, [activeTab]);

  const totalUsers = userData.length;

  const activeUsersCount = userData.filter(
    (user) => user.status === "Active"
  ).length;

  const tabs = [
    {
      id: "userList",
      label: "User List",
      icon: FiEdit2,
      count: totalUsers,
    },
    {
      id: "userComplain",
      label: "User Complaints",
      icon: FiPlusSquare,
      count: complaints.length,
    },
  ];

  const renderActiveTab = () => {
    switch (activeTab) {
      case "userList":
        return <UserList userList={userData} allComplaints={complaints} />; 
      case "userComplain":
        return <UserComplain complaints={complaints} />;
      default:
        return null;
    }
  };

  return (
    <div className="p-6 bg-[#F3F4F6] min-h-screen">
      {/* Tabs */}
      <div className="flex gap-2 bg-white p-2 rounded-2xl shadow-sm w-fit mb-6">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                isActive
                  ? "bg-blue-600 text-white shadow"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              <Icon size={16} />
              <span>{tab.label}</span>
              <span
                className={`text-xs px-2 py-0.5 rounded-full ${
                  isActive
                    ? "bg-white text-blue-600"
                    : "bg-gray-200 text-gray-600"
                }`}
              >
                {tab.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Content */}
      <div className="bg-white rounded-3xl shadow-sm overflow-hidden">
        {renderActiveTab()}
      </div>
    </div>
  );
};

export default UserManagement;
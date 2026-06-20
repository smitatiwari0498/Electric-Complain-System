// ...existing code...
import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  FaBell,
  FaClipboardList,
  FaCheckCircle,
  FaSpinner,
  FaClock,
} from "react-icons/fa";

import { useNavigate } from "react-router-dom";

import {
  BarChart,
  Bar,
  XAxis,  
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend,
  CartesianGrid,
} from "recharts";

const UserDashboard = ({ user = {}, complaints = [], notifications = [] }) => {
  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  // ================= NEW STATES =================

  const [dashboardStats, setDashboardStats] = useState({
    total_complaints: 0,
    resolved: 0,
    in_progress: 0,
    pending: 0,
  });

  const [recentComplaints, setRecentComplaints] = useState([]);

  const [userData, setUserData] = useState({
    name: "",
    accountNumber: "",
    serviceArea: "",
  });

  // ================= FETCH DASHBOARD DATA =================
   const fetchDashboardData = async () => {
      try {
       const response = await axios.get("http://localhost:5000/complaints/getAllComplaints",
  {
    headers: {
      Authorization: `Bearer ${ token } `,
    },
  }
  );
  setDashboardStats({resolved:response.data.complaints.filter(c => c.status === "Resolved").length, in_progress: response.data.complaints.filter(c => c.status === "InProgress").length, pending: response.data.complaints.filter(c => c.status === "Pending").length, total_complaints: response.data.complaints.length});
  setRecentComplaints(response.data.complaints.slice(0, 5));      
  console.log("DASHBOARD DATA:", response.data);
        //setRecentComplaints(response.data.complaints);
      }catch (error) {
        console.error("DASHBOARD DATA ERROR:", error);
      }
    }
  useEffect(() => {
    fetchDashboardData();
   }, []);


  // ================= CHART DATA =================

  const chartData = [
    {
      status: "Resolved",
      count: Number(dashboardStats.resolved),
    },
    {
      status: "In Progress",
      count: Number(dashboardStats.in_progress),
    },
    {
      status: "Pending",
      count: Number(dashboardStats.pending),
    },
  ];

  return (
    <div className="p-6 bg-[#f4f7fc] min-h-screen">

      {/* ================= USER INFO ================= */}

      <div className="flex justify-between items-center mb-8 bg-white px-7 py-6 rounded-3xl border border-gray-200 shadow-sm">

        <div className="flex items-center gap-5">

          <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white flex items-center justify-center text-2xl font-bold shadow-md">
            {(userData?.name || user?.name)?.charAt(0) || "U"}
          </div>

          <div>

            <h2 className="text-3xl font-bold text-gray-800">
              Hello, {userData.name || user.name || "User"}
            </h2>

            <p className="text-gray-500 mt-1 text-sm">
              Account: {userData.accountNumber || user.accountNumber || "Not Available"} |
              Area: {userData.serviceArea || user.serviceArea || "Not Available"}
            </p>

          </div>

        </div>

        <div className="relative">

          <div className="bg-gray-100 p-4 rounded-2xl border border-gray-200">

            <FaBell className="text-2xl text-gray-700" />

          </div>

        </div>

      </div>

      {/* ================= SUMMARY CARDS ================= */}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">

        {/* TOTAL */}

        <div className="bg-white rounded-3xl p-7 border border-blue-100 hover:-translate-y-1 transition duration-300">

          <div className="flex justify-between items-center">

            <div>

              <h3 className="text-gray-500 text-sm font-semibold uppercase tracking-wide">
                Total Complaints
              </h3>

              <p className="text-5xl font-bold text-gray-800 mt-5">
                {dashboardStats.total_complaints}
              </p>

            </div>

            <div className="bg-blue-50 p-5 rounded-2xl">
              <FaClipboardList className="text-4xl text-blue-600" />
            </div>

          </div>

        </div>

        {/* RESOLVED */}

        <div className="bg-white rounded-3xl p-7 border border-green-100 hover:-translate-y-1 transition duration-300">

          <div className="flex justify-between items-center">

            <div>

              <h3 className="text-gray-500 text-sm font-semibold uppercase tracking-wide">
                Resolved
              </h3>

              <p className="text-5xl font-bold text-green-600 mt-5">
                {dashboardStats.resolved}
              </p>

            </div>

            <div className="bg-green-50 p-5 rounded-2xl">
              <FaCheckCircle className="text-4xl text-green-600" />
            </div>

          </div>

        </div>

        {/* IN PROGRESS */}

        <div className="bg-white rounded-3xl p-7 border border-yellow-100 hover:-translate-y-1 transition duration-300">

          <div className="flex justify-between items-center">

            <div>

              <h3 className="text-gray-500 text-sm font-semibold uppercase tracking-wide">
                In Progress
              </h3>

              <p className="text-5xl font-bold text-yellow-500 mt-5">
                {dashboardStats.in_progress}
              </p>

            </div>

            <div className="bg-yellow-50 p-5 rounded-2xl">
              <FaSpinner className="text-4xl text-yellow-500" />
            </div>

          </div>

        </div>

        {/* PENDING */}

        <div className="bg-white rounded-3xl p-7 border border-red-100 hover:-translate-y-1 transition duration-300">

          <div className="flex justify-between items-center">

            <div>

              <h3 className="text-gray-500 text-sm font-semibold uppercase tracking-wide">
                Pending
              </h3>

              <p className="text-5xl font-bold text-red-500 mt-5">
                {dashboardStats.pending}
              </p>

            </div>

            <div className="bg-red-50 p-5 rounded-2xl">
              <FaClock className="text-4xl text-red-500" />
            </div>

          </div>

        </div>

      </div>

      {/* ================= CHART ================= */}

      <div className="bg-white rounded-3xl border border-gray-200 p-7 mb-8">

        <div className="flex justify-between items-center mb-6">

          <div>

            <h3 className="text-2xl font-bold text-gray-800">
              Complaint Analytics
            </h3>

            <p className="text-gray-500 text-sm mt-1">
              Overview of complaint status
            </p>

          </div>

        </div>

        <ResponsiveContainer width="100%" height={340}>

          <BarChart
            data={chartData}
            margin={{
              top: 10,
              right: 20,
              left: 0,
              bottom: 10,
            }}
          >

            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />

            <XAxis dataKey="status" />

            <YAxis allowDecimals={false} />

            <Tooltip />

            <Legend />

            <Bar
              dataKey="count"
              fill="#2563eb"
              radius={[12, 12, 0, 0]}
            />

          </BarChart>

        </ResponsiveContainer>

      </div>

      {/* ================= RECENT COMPLAINTS ================= */}

      <div className="bg-white rounded-3xl border border-gray-200 p-7 mb-8">

        <div className="flex justify-between items-center mb-6">

          <div>

            <h3 className="text-2xl font-bold text-gray-800">
              Recent Complaints
            </h3>

            <p className="text-gray-500 text-sm mt-1">
              Latest complaint activities
            </p>

          </div>

        </div>

        <div className="overflow-x-auto">

          <table className="w-full">

            <thead>

              <tr className="bg-gray-100 text-gray-700">

                <th className="py-4 px-5 text-left rounded-l-2xl">
                  ID
                </th>

                <th className="py-4 px-5 text-left">
                  Type
                </th>

                <th className="py-4 px-5 text-left">
                  Date Filed
                </th>

                <th className="py-4 px-5 text-left">
                  Status
                </th>

                <th className="py-4 px-5 text-left rounded-r-2xl">
                  Action
                </th>

              </tr>

            </thead>

            <tbody>

              {recentComplaints.length > 0 ? (

                recentComplaints.map((c) => (

                  <tr
                    key={c.complaint_id || c.id}
                    className="border-b border-gray-100 hover:bg-blue-50 transition duration-200"
                  >

                    <td className="py-5 px-5 font-semibold text-gray-700">
                      #{c.complaint_id || c.id}
                    </td>

                    <td className="py-5 px-5 text-gray-700 font-medium">
                      {c.type_name || c.type}
                    </td>

                    <td className="py-5 px-5 text-gray-500">

                      {
                        c.created_at
                          ? new Date(c.created_at).toLocaleDateString()
                          : c.date
                      }

                    </td>

                    <td className="py-5 px-5">

                      <span
                        className={`px-4 py-2 rounded-full text-xs font-bold text-white ${
                          c.status === "Resolved"
                            ? "bg-green-500"
                            : c.status === "In Progress"
                            ? "bg-yellow-500"
                            : "bg-red-500"
                        }`}
                      >

                        {c.status}

                      </span>

                    </td>

                    <td className="py-5 px-5 flex gap-3">

                      {/* VIEW BUTTON */}

                      {/* VIEW BUTTON */}

                        <button
                        onClick={() =>
                          navigate("/dashboard/myComplaints")
                        }
                        className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-xl text-sm font-semibold transition"
                      >
                        View
                      </button>

                      {/* TRACK BUTTON */}

                      <button
                        onClick={() =>
                          navigate("/dashboard/trackComplaint")
                        }
                        className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-xl text-sm font-semibold transition"
                      >
                        Track
                      </button>

                    </td>

                  </tr>

                ))

              ) : (

                <tr>

                  <td
                    colSpan="5"
                    className="text-center py-10 text-gray-500 font-medium"
                  >

                    No complaints found

                  </td>

                </tr>

              )}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
};

export default UserDashboard;
import axios from "axios";
import { useState, useMemo, useEffect } from "react";
import Chart from "react-apexcharts";
import { FaArrowTrendUp } from "react-icons/fa6";
import { FiPlus, FiBell, FiX } from "react-icons/fi";
import { io } from "socket.io-client";

const socket = io("http://localhost:5000");

const WEEKLY_DATA = {
  all:      { resolved: [4, 5, 3, 6, 7, 5, 8], pending: [2, 3, 1, 4, 2, 3, 2] },
  resolved: { resolved: [4, 5, 3, 6, 7, 5, 8], pending: [0, 0, 0, 0, 0, 0, 0] },
  progress: { resolved: [2, 3, 2, 3, 4, 3, 2], pending: [1, 1, 1, 2, 1, 1, 2] },
  pending:  { resolved: [0, 0, 0, 0, 0, 0, 0], pending: [2, 3, 1, 4, 2, 3, 2] },
};

const MONTHLY_DATA = {
  all:      [10, 12, 15, 18, 14, 20, 22, 17, 19, 24],
  resolved: [4,  5,  7,  8,  6,  9,  10, 7,  8,  11],
  progress: [3,  4,  5,  6,  5,  7,  6,  5,  6,  7 ],
  pending:  [3,  3,  3,  4,  3,  4,  6,  5,  5,  6 ],
};

const AREA_LIST = [
  { name: "Civil Lines", status: "Completed"   },
  { name: "Model Town",  status: "In Progress" },
  { name: "Cantt",       status: "Pending"     },
];

const COLOR_MAP = {
  all:      { main: "#2563EB", light: "#99c2ff" },
  resolved: { main: "#22c55e", light: "#bbf7d0" },
  progress: { main: "#facc15", light: "#fde68a" },
  pending:  { main: "#ef4444", light: "#fecaca" },
};

const AdminDashboard = () => {
  const [activeFilter, setActiveFilter]         = useState("all");
  const [notifications, setNotifications]       = useState([]);
  const [showNotifications, setShowNotifications] = useState(false);
  const [unreadCount, setUnreadCount]           = useState(0);
  const [complaints, setComplaints]             = useState([]);

  const token = localStorage.getItem("token");

  const SUMMARY_CARDS = [
    { id: "all",      title: "Total Complaints",  value: complaints.length },
    { id: "resolved", title: "Resolved",          value: complaints.filter((c) => c.status?.toLowerCase() === "resolved").length },
    { id: "progress", title: "In-Progress",       value: complaints.filter((c) => c.status?.toLowerCase() === "inprogress").length },
    { id: "pending",  title: "Pending / On-Hold", value: complaints.filter((c) => c.status?.toLowerCase() === "pending").length },
  ];

  const getComplaints = async () => {
    try {
      const { data } = await axios.get(
        "http://localhost:5000/admin/getAll",
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setComplaints(data);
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

 useEffect(() => {
  const staffId = localStorage.getItem("staff_id");

  // ← ADMIN REGISTER
  socket.emit("register_admin", staffId);
  console.log("register_admin emitted:", staffId);

  socket.on("connect", () => {
    socket.emit("register_admin", staffId); // reconnect pe bhi
  });

  socket.on("new_comp laint", (data) => {
    console.log("new_complaint received:", data);
    setNotifications((prev) => [data, ...prev]);
    setUnreadCount((prev) => prev + 1);
    getComplaints();
  });

  getComplaints();

  return () => {
    socket.off("new_complaint");
    socket.off("connect");
  };
}, []);
  const handleBellClick = () => {
    setShowNotifications((prev) => !prev);
    setUnreadCount(0);
  };

  const removeNotification = (index) => {
    setNotifications((prev) => prev.filter((_, i) => i !== index));
  };

  const weeklyChartOptions = useMemo(() => ({
    chart:       { toolbar: { show: false } },
    plotOptions: { bar: { borderRadius: 20, columnWidth: "45%" } },
    xaxis:       { categories: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"] },
    colors:      [COLOR_MAP[activeFilter].main, COLOR_MAP[activeFilter].light],
  }), [activeFilter]);

  const monthlyChartOptions = useMemo(() => ({
    chart:  { toolbar: { show: false } },
    stroke: { curve: "smooth", width: 3 },
    colors: [COLOR_MAP[activeFilter].main],
    xaxis:  {
      categories: [
        "Day 1","Day 4","Day 7","Day 10","Day 13",
        "Day 16","Day 19","Day 22","Day 25","Day 28",
      ],
    },
  }), [activeFilter]);

  const radialChartConfig = (value) => ({
    options: {
      chart: { sparkline: { enabled: true } },
      plotOptions: {
        radialBar: {
          startAngle: -90,
          endAngle:    90,
          hollow:      { size: "60%" },
          track:       { background: "#E5E7EB" },
          dataLabels:  { value: { fontSize: "18px", fontWeight: 600 } },
        },
      },
      colors: ["#2563EB"],
    },
    series: [value],
  });

  const weeklySeries = useMemo(() => {
    const data = WEEKLY_DATA[activeFilter] || WEEKLY_DATA.all;
    return [
      { name: "Resolved", data: data.resolved },
      { name: "Pending",  data: data.pending  },
    ];
  }, [activeFilter]);

  const monthlySeries = useMemo(
    () => [{ name: "Complaints", data: MONTHLY_DATA[activeFilter] || MONTHLY_DATA.all }],
    [activeFilter]
  );

  return (
    <div className="p-4 md:p-6 bg-[#F9FAFB] min-h-screen space-y-6">

      {/* NOTIFICATION BELL */}
      <div className="flex justify-end relative">
        <button
          onClick={handleBellClick}
          className="relative p-2 bg-white rounded-full shadow-sm border border-gray-200"
        >
          <FiBell size={22} className="text-gray-600" />
          {unreadCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
              {unreadCount}
            </span>
          )}
        </button>

        {showNotifications && (
          <div className="absolute top-12 right-0 w-80 bg-white rounded-2xl shadow-xl border border-gray-100 z-50 max-h-96 overflow-y-auto">
            <div className="p-4 border-b border-gray-100 flex justify-between items-center">
              <h4 className="font-semibold text-gray-700">New Complaints</h4>
              <span className="text-xs text-gray-400">{notifications.length} total</span>
            </div>
            {notifications.length === 0 ? (
              <p className="text-sm text-gray-400 text-center py-6">No new complaints</p>
            ) : (
              notifications.map((n, i) => (
                <div key={i} className="p-4 border-b border-gray-50 hover:bg-gray-50 transition-colors">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-gray-700">
                        #{n.complaintId} — {n.type}
                      </p>
                      <p className="text-xs text-gray-500 mt-1">Zone: {n.zone}</p>
                      <p className="text-xs text-gray-500">Priority: {n.priority}</p>
                      <p className="text-xs text-gray-400 mt-1">
                        {new Date(n.createdAt).toLocaleTimeString()}
                      </p>
                    </div>
                    <button
                      onClick={() => removeNotification(i)}
                      className="text-gray-300 hover:text-red-400 ml-2"
                    >
                      <FiX size={16} />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>

      {/* SUMMARY CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {SUMMARY_CARDS.map((card) => {
          const isActive = activeFilter === card.id;
          return (
            <div
              key={card.id}
              onClick={() => setActiveFilter(card.id)}
              className={`rounded-2xl shadow-sm p-5 cursor-pointer transition-all duration-300 flex flex-col justify-between
              ${isActive ? "text-white" : "bg-white border-l-4"}`}
              style={{
                backgroundColor: isActive ? COLOR_MAP[card.id].main : "",
                borderColor:     !isActive ? COLOR_MAP[card.id].main : "",
              }}
            >
              <p className={`text-sm ${isActive ? "opacity-80" : "text-gray-500"}`}>
                {card.title}
              </p>
              <h2 className="text-2xl font-semibold mt-1">{card.value}</h2>
              <div className={`flex items-center gap-1 text-xs mt-2 ${isActive ? "opacity-80" : "text-gray-500"}`}>
                <FaArrowTrendUp size={14} /> Increased from last month
              </div>
            </div>
          );
        })}
      </div>

      {/* CHARTS */}
      <div className="grid grid-cols-2 xl:grid-cols-5 gap-6">
        <div className="xl:col-span-3 bg-white rounded-3xl shadow-sm p-5">
          <h3 className="font-medium mb-4">Weekly Complaint Report ({activeFilter})</h3>
          <Chart options={weeklyChartOptions} series={weeklySeries} type="bar" height={280} />
        </div>
        <div className="xl:col-span-2 bg-white rounded-3xl shadow-sm p-5">
          <h3 className="font-medium mb-4">Monthly Trend ({activeFilter})</h3>
          <Chart options={monthlyChartOptions} series={monthlySeries} type="line" height={280} />
        </div>
      </div>

      {/* BOTTOM */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-3xl shadow-sm p-5">
          <div className="flex justify-between mb-4">
            <h3 className="font-medium">Power House Administration</h3>
            <button className="flex items-center gap-1 text-xs bg-blue-100 px-3 py-1 rounded-full">
              <FiPlus size={14} /> Add Area
            </button>
          </div>
          <div className="space-y-4">
            {AREA_LIST.map((area) => (
              <div key={area.name} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-blue-100" />
                  <span>{area.name}</span>
                </div>
                <span className="text-xs bg-blue-100 px-3 py-1 rounded-full">
                  {area.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-3xl shadow-sm p-5">
          <h3 className="font-medium mb-4">Regional Progress</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[75, 55, 90].map((value, index) => {
              const config = radialChartConfig(value);
              return (
                <div key={index} className="text-center">
                  <Chart options={config.options} series={config.series} type="radialBar" height={180} />
                  <p className="text-sm mt-1">Zone {index + 1}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

    </div>
  );
};

export default AdminDashboard;
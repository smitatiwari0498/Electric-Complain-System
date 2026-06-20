import React, { useMemo, useEffect, useState } from "react";
import axios from "axios";
import HeaderSection  from "../Components/SatffDashboard/HeaderSection";
import StatsSection   from "../Components/SatffDashboard/StatsSection";
import ChartsSection  from "../Components/SatffDashboard/ChartsSection";
import BottomSection  from "../Components/SatffDashboard/BottomSection";
import {
  FaClipboardList, FaSyncAlt, FaCheckCircle, FaExclamationTriangle,
} from "react-icons/fa";

const StaffDashboard = () => {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading]       = useState(true);

  const token = localStorage.getItem("token");

  /* ===== FETCH STAFF COMPLAINTS ===== */
  useEffect(() => {
    const fetchComplaints = async () => {
      try {
        const { data } = await axios.get(
          "http://localhost:5000/staff/staff-complaints",
          { headers: { Authorization: `Bearer ${token}` } }
        );
        console.log(data);
        setComplaints(data);
      } catch (err) {
        if (err.response?.status === 401) {
          localStorage.clear();
          window.location.href = "/userAdminLogin";
        }
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchComplaints();
  }, []);

  /* ===== STATS ===== */
  const stats = useMemo(() => {
    
    const pending    = complaints.filter((c) => c.status === "Pending").length;
    const inProgress = complaints.filter((c) => c.status === "InProgress").length;
    const completed  = complaints.filter((c) => c.status === "Resolved").length;
    const urgent     = complaints.filter((c) =>
      ["High", "Critical"].includes(c.priority)
    ).length;

    return {
      pending: {
        icon: <FaClipboardList />,
        bg:   "bg-blue-100",
        text: "text-blue-600",
        sub:  `${pending} Tasks pending`,
      },
      progress: {
        icon: <FaSyncAlt />,
        bg:   "bg-orange-100",
        text: "text-orange-600",
        sub:  `${inProgress} Tasks in progress`,
      },
      completed: {
        icon: <FaCheckCircle />,
        bg:   "bg-green-100",
        text: "text-green-600",
        sub:  `${completed} Tasks completed`,
      },
      urgent: {
        icon: <FaExclamationTriangle />,
        bg:   "bg-red-100",
        text: "text-red-600",
        sub:  `${urgent} Requires attention`,
      },
    };
  }, [complaints]);

  /* ===== PROGRESS ===== */
  const progress = useMemo(() => {
    const total     = complaints.length;
    const completed = complaints.filter((c) => c.status === "Resolved").length;
    const percentage = total ? Math.round((completed / total) * 100) : 0;
    return { percentage, completed, total };
  }, [complaints]);

  /* ===== CATEGORIES ===== */
  const categories = useMemo(() => {
    const map    = {};
    const colors = ["blue", "green", "yellow", "purple"];

    complaints.forEach((c) => {
      map[c.type_name] = (map[c.type_name] || 0) + 1;
    });

    return Object.keys(map).map((key, index) => ({
      name:  key,
      value: map[key],
      color: colors[index % colors.length],
    }));
  }, [complaints]);

  /* ===== WEEKLY ===== */
  const weekly = useMemo(() => {
    const days  = Array(7).fill(0);
    const today = new Date();

    complaints.forEach((c) => {
      const date = new Date(c.created_at);
      const diff = Math.floor((today - date) / (1000 * 60 * 60 * 24));
      if (diff >= 0 && diff < 7) {
        days[6 - diff] += 1;
      }
    });

    return days;
  }, [complaints]);

  /* ===== UPCOMING DEADLINES ===== */
  const upcomingDeadlines = useMemo(() => {
    const today = new Date();

    return complaints
      .filter((c) => c.status !== "Resolved")
      .filter((c) => {
        if (!c.resolved_at) return false;
        const resolve = new Date(c.resolved_at);
        const diff    = (resolve - today) / (1000 * 60 * 60 * 24);
        return diff <= 1;
      })
      .map((c) => ({
        id:    c.complaint_id,
        title: `${c.type_name} - ${c.zone_name}`,
        time:  new Date(c.resolved_at).toLocaleTimeString(),
      }));
  }, [complaints]);

  /* ===== RECENT ACTIVITIES ===== */
  const recentActivities = useMemo(() => {
    return complaints.slice(0, 3).map((c) => ({
      id:    c.complaint_id,
      title: `#${c.complaint_id} — ${c.type_name} is ${c.status}`,
      time:  new Date(c.created_at).toLocaleTimeString(),
    }));
  }, [complaints]);

  /* ===== CSV REPORT ===== */
  const generateCSVReport = () => {
    const headers = [
      "Complaint ID", "User Name", "Type", "Zone",
      "Status", "Priority", "Address", "Created At",
    ];

    const rows = complaints.map((c) => [
      c.complaint_id,
      c.user_name,
      c.type_name,
      c.zone_name,
      c.status,
      c.priority,
      c.address,
      new Date(c.created_at).toLocaleDateString(),
    ]);

    const formatRow = (row) => row.map((val) => `"${val}"`).join(",");
    const csv =
      "data:text/csv;charset=utf-8," +
      [formatRow(headers), ...rows.map(formatRow)].join("\n");

    const link = document.createElement("a");
    link.href     = encodeURI(csv);
    link.download = `staff_report_${Date.now()}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6 bg-[#F4F7FE] min-h-screen">
      <HeaderSection
        user={{
          name: localStorage.getItem("staff_name") || "Staff",
          date: new Date().toLocaleString(),
        }}
        onGenerateReport={generateCSVReport}
      />

      <StatsSection stats={stats} />

      <ChartsSection
        progress={progress}
        weekly={weekly}
        categories={categories}
      />

      <BottomSection
        upcomingDeadlines={upcomingDeadlines}
        recentActivities={recentActivities}
      />
    </div>
  );
};

export default StaffDashboard;
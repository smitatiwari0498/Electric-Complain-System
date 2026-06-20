import React, { useMemo } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const OverviewChart = ({ filter }) => {
  const chartData = useMemo(
    () => ({
      Daily: [
        { name: "Mon", pending: 5, resolved: 10, inProcess: 3 },
        { name: "Tue", pending: 8, resolved: 12, inProcess: 5 },
      ],
      Weekly: [
        { name: "Week 1", pending: 20, resolved: 45, inProcess: 15 },
        { name: "Week 2", pending: 15, resolved: 50, inProcess: 10 },
      ],
      Monthly: [
        { name: "Jan", pending: 30, resolved: 60, inProcess: 20 },
        { name: "Feb", pending: 45, resolved: 40, inProcess: 25 },
        { name: "Mar", pending: 25, resolved: 70, inProcess: 15 },
        { name: "Apr", pending: 50, resolved: 55, inProcess: 30 },
        { name: "May", pending: 35, resolved: 80, inProcess: 22 },
        { name: "Jun", pending: 40, resolved: 65, inProcess: 28 },
      ],
      Yearly: [
        { name: "2024", pending: 400, resolved: 900, inProcess: 200 },
        { name: "2025", pending: 500, resolved: 1100, inProcess: 300 },
      ],
    }),
    []
  );

  const activeData = chartData[filter] || chartData.Monthly;

  return (
    <div className="p-4 bg-white border border-gray-100 shadow-lg rounded-3xl">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-bold text-gray-800">Overview Stats</h3>

        <div className="flex gap-4 text-xs">
          <div className="flex items-center gap-1">
            <span className="w-3 h-3 rounded-full bg-[#EF4444]" />
            Pending
          </div>

          <div className="flex items-center gap-1">
            <span className="w-3 h-3 rounded-full bg-[#22C55E]" />
            Resolved
          </div>

          <div className="flex items-center gap-1">
            <span className="w-3 h-3 rounded-full bg-[#F59E0B]" />
            In Process
          </div>
        </div>
      </div>

      <div className="w-full h-50">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={activeData}
            margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
              stroke="#F1F5F9"
            />

            <XAxis
              dataKey="name"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#94A3B8", fontSize: 12 }}
              dy={10}
            />

            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#94A3B8", fontSize: 12 }}
            />

            <Tooltip
              cursor={{ fill: "#F8FAFC" }}
              contentStyle={{
                borderRadius: "12px",
                border: "none",
                boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
              }}
            />

            <Bar
              dataKey="pending"
              fill="#EF4444"
              radius={[4, 4, 0, 0]}
              barSize={10}
            />

            <Bar
              dataKey="resolved"
              fill="#22C55E"
              radius={[4, 4, 0, 0]}
              barSize={10}
            />

            <Bar
              dataKey="inProcess"
              fill="#F59E0B"
              radius={[4, 4, 0, 0]}
              barSize={10}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default OverviewChart;
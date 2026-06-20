import { CheckCircle2, Clock } from "lucide-react";
import {
  AreaChart,
  Area,
  ResponsiveContainer,
  XAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import { ROLE_CONFIG, ZONE_CONFIG } from "../../../Data/Data.js";

const StaffRowCard = ({ staff }) => {
  const performanceTrend = [
    { week: "W1", value: 40 },
    { week: "W2", value: 70 },
    { week: "W3", value: 50 },
    { week: "W4", value: 90 },
    { week: "W5", value: 65 },
    { week: "W6", value: 85 },
  ];

  const firstInitial = staff?.staff_first_name?.charAt(0) || "";

  const roleName =
    ROLE_CONFIG.find((role) => role.id === staff.role_id)?.name ||
    staff.role_id;

  const zoneName =
    ZONE_CONFIG.find((zone) => zone.id === staff.zone_id)?.name ||
    staff.zone_id;

  return (
    <div className="bg-white p-4 sm:p-5 lg:p-6 rounded-3xl border border-gray-100 shadow-sm flex flex-col gap-5 sm:gap-6">
      <div className="flex flex-col md:flex-row items-center gap-5 sm:gap-6">
        <div className="flex items-center gap-3 sm:gap-4 w-full md:w-1/3">
          <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-2xl bg-linear-to-br from-indigo-500 to-purple-600 text-white flex items-center justify-center font-bold text-md sm:text-2xl">
            {firstInitial}
          </div>

          <div>
            <h4 className="font-extrabold text-gray-900 text-md sm:text-xl leading-tight">
              {staff.staff_first_name} {staff.staff_last_name}
            </h4>

            <div className="flex items-center gap-2 sm:gap-3 mt-1">
              <span className="text-[10px] sm:text-xs text-gray-400">
                ID: #{staff.staff_id}
              </span>

              <span
                className={`px-2 py-1 text-[9px] sm:text-[10px] font-bold rounded-full ${
                  staff.status === "Active"
                    ? "bg-green-100 text-green-600"
                    : "bg-red-100 text-red-600"
                }`}
              >
                {staff.status}
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-around w-full md:w-1/3 border-x border-gray-50 px-4 sm:px-6">
          <div className="text-center">
            <div className="flex items-center gap-1.5 sm:gap-2 text-green-500 justify-center mb-1">
              <CheckCircle2 size={16} />
              <span className="text-[9px] sm:text-[10px] font-bold uppercase text-gray-400">
                Resolved
              </span>
            </div>
            <p className="text-[15px] sm:text-[18px]  font-black text-gray-800">142</p>
          </div>

          <div className="text-center">
            <div className="flex items-center gap-1.5 sm:gap-2 text-orange-500 justify-center mb-1">
              <Clock size={16}  />
              <span className="text-[9px] sm:text-[10px] font-bold uppercase text-gray-400">
                Avg. Time
              </span>
            </div>
            <p className="text-[15px] sm:text-[18px]  font-black text-gray-800">38m</p>
          </div>
        </div>

        <div className="flex items-center justify-around w-full md:w-1/3 border-x border-gray-50 px-4 sm:px-6">
          <div className="text-center">
            <span className="text-[9px] sm:text-[10px] font-bold uppercase text-gray-400">
              Role
            </span>
            <p className="text-[15px] sm:text-[18px]  font-black text-gray-800">
              {roleName || "N/A"}
            </p>
          </div>

          <div className="text-center">
            <span className="text-[9px] sm:text-[10px] font-bold uppercase text-gray-400">
              Zone
            </span>
            <p className="text-[15px] sm:text-[18px]  font-black text-gray-800">
              {zoneName || "N/A"}
            </p>
          </div>
        </div>
      </div>

      <div className="h-28 sm:h-32 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={performanceTrend}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="week" axisLine={false} tickLine={false} tick={{ fontSize: 10 }}
/>
            <Tooltip />
            <Area
              type="monotone"
              dataKey="value"
              stroke="#6366f1"
              fill="#c7d2fe"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default StaffRowCard;

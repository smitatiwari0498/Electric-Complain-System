import { X, Calendar, Tag, User, Clock, Info, Phone, MapPin, MessageSquare } from "lucide-react";

const SidePanel = ({ open, data, onClose, onUpdateStatus }) => {
  if (!data) return null;

  return (
    <>
      <div
        className={`fixed top-0 right-0 h-full w-105 bg-white shadow-[-10px_0_30px_-15px_rgba(0,0,0,0.1)] transform transition-transform duration-500 ease-out ${
          open ? "translate-x-0 z-50" : "translate-x-full z-50"
        }`}
      >
        <div className="flex flex-col h-full bg-slate-50/30">

          {/* HEADER */}
          <div className="flex items-center justify-between px-6 py-5 bg-white border-b border-slate-100">
            <div>
              <h2 className="text-xl font-bold text-slate-800">Complaint Details</h2>
              <p className="text-xs text-blue-600 font-medium mt-0.5">ID: #{data.id}</p>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-full hover:bg-red-50 text-slate-400 hover:text-red-500 transition-colors"
            >
              <X size={20} />
            </button>
          </div>

          {/* CONTENT */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">

            {/* BADGES */}
            <div className="flex gap-3 flex-wrap">
              <span className={`px-3 py-1 rounded-full text-xs font-semibold border uppercase ${
                data.status === "Pending"    ? "bg-amber-100 text-amber-700 border-amber-200"     :
                data.status === "InProgress" ? "bg-blue-100 text-blue-700 border-blue-200"        :
                data.status === "Working"    ? "bg-purple-100 text-purple-700 border-purple-200"  :
                data.status === "Resolved"   ? "bg-emerald-100 text-emerald-700 border-emerald-200" :
                "bg-red-100 text-red-700 border-red-200"
              }`}>
                {data.status}
              </span>
              <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${
                data.priority === "Critical" ? "bg-red-100 text-red-700 border-red-200"          :
                data.priority === "High"     ? "bg-orange-100 text-orange-700 border-orange-200" :
                data.priority === "Medium"   ? "bg-yellow-100 text-yellow-700 border-yellow-200" :
                "bg-slate-100 text-slate-700 border-slate-200"
              }`}>
                {data.priority} Priority
              </span>
            </div>

            {/* INFO */}
            <div className="grid grid-cols-1 gap-5">
              <DetailItem icon={<User size={16} />}   label="Customer Name"  value={data.user}     />
              <DetailItem icon={<Phone size={16} />}  label="Mobile Number"  value={data.mobile}   />
              <DetailItem icon={<MapPin size={16} />} label="Address"        value={data.address}  />
              <DetailItem icon={<Tag size={16} />}    label="Category"       value={data.category} />
              <DetailItem icon={<Info size={16} />}   label="Zone"           value={data.zone}     />
            </div>

            <hr className="border-slate-100" />

            {/* DESCRIPTION */}
            <div>
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                Description
              </label>
              <div className="mt-2 p-4 bg-white border border-slate-100 rounded-xl text-slate-600 text-sm leading-relaxed shadow-sm">
                {data.description || "No description provided"}
              </div>
            </div>

            {/* TIMELINE */}
            <div className="grid grid-cols-2 gap-4">
              <TimelineBox icon={<Calendar size={16} />} label="Created"  date={data.createdAt} color="blue"  />
              <TimelineBox icon={<Clock size={16} />}    label="Due Date" date={data.dueAt}     color="amber" />
            </div>

          </div>

          {/* FOOTER */}
          <div className="p-4 bg-white border-t border-slate-100 flex gap-3">

            {/* Pending — no action yet */}
            {data.status === "Pending" && (
              <button
                disabled
                className="flex-1 py-2.5 rounded-lg font-medium text-sm bg-slate-100 text-slate-400 cursor-not-allowed"
              >
                Waiting for Assignment
              </button>
            )}

            {/* InProgress → Working */}
            {data.status === "InProgress" && (
              <button
                onClick={() => onUpdateStatus(data.id, "Working")}
                className="flex-1 py-2.5 rounded-lg font-medium text-sm bg-purple-600 hover:bg-purple-700 text-white shadow-md transition"
              >
                Start Working
              </button>
            )}

            {/* Working → Resolved */}
            {data.status === "Working" && (
              <button
                onClick={() => onUpdateStatus(data.id, "Resolved")}
                className="flex-1 py-2.5 rounded-lg font-medium text-sm bg-emerald-600 hover:bg-emerald-700 text-white shadow-md transition"
              >
                Mark Resolved
              </button>
            )}

            {/* Closed */}
            {(data.status === "Resolved" || data.status === "Rejected") && (
              <button
                disabled
                className="flex-1 py-2.5 rounded-lg font-medium text-sm bg-slate-100 text-slate-400 cursor-not-allowed"
              >
                Closed
              </button>
            )}

            <button
              className="p-2.5 bg-slate-100 text-blue-600 rounded-lg hover:bg-blue-50 hover:text-blue-800 transition-colors border border-slate-200 shadow-sm"
              title="Chat with Customer"
            >
              <MessageSquare size={20} />
            </button>

          </div>

        </div>
      </div>
    </>
  );
};

const DetailItem = ({ icon, label, value }) => (
  <div className="flex items-start gap-3">
    <div className="mt-0.5 text-blue-500">{icon}</div>
    <div>
      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tight">{label}</p>
      <p className="text-sm font-semibold text-slate-700">{value || "N/A"}</p>
    </div>
  </div>
);

const TimelineBox = ({ icon, label, date, color }) => (
  <div className="flex items-center gap-3 p-3 bg-white rounded-lg border border-slate-100">
    <div className={`p-2 rounded-md ${
      color === "blue" ? "bg-blue-50 text-blue-600" : "bg-amber-50 text-amber-600"
    }`}>
      {icon}
    </div>
    <div>
      <p className="text-[10px] text-slate-400 font-bold uppercase">{label}</p>
      <p className="text-xs font-medium text-slate-700">{date}</p>
    </div>
  </div>
);

export default SidePanel;
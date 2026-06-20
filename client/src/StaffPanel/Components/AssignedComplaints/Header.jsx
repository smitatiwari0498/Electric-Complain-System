import { Search, ListFilter, ChevronDown } from "lucide-react";

const Header = ({ filters, setFilters }) => {
  return (
    <div className="flex flex-col gap-6 mb-6">
      {/* 1. TOP SECTION: Title */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-blue-600 rounded-xl shadow-lg shadow-blue-200">
            <ListFilter className="text-white" size={22} />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-800 tracking-tight">
              Assigned Complaints
            </h1>
            <p className="text-sm text-slate-500 font-medium">
              Manage and track your active service requests
            </p>
          </div>
        </div>

        {/* Optional: Yahan aap Date ya koi Stats dikha sakte hain */}
        <div className="hidden md:block text-right">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Today</p>
          <p className="text-sm font-semibold text-slate-700">{new Date().toLocaleDateString('en-GB')}</p>
        </div>
      </div>

      {/* 2. BOTTOM SECTION: Filters Bar */}
      <div className="bg-white p-3 rounded-2xl shadow-sm border border-slate-100 flex flex-wrap items-center gap-3">

        {/* Search ID */}
        <div className="relative group flex-1 min-w-37.5">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 transition-colors" size={18} />
          <input
            type="text"
            value={filters.searchId}
            onChange={(e) => setFilters({ ...filters, searchId: e.target.value })}
            placeholder="Search Ticket ID..."
            className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-100 rounded-xl outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400 focus:bg-white transition-all text-sm font-medium"
          />
        </div>

        {/* Search User */}
        <div className="relative group flex-[1.5] min-w-50">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 transition-colors" size={18} />
          <input
            type="text"
            value={filters.searchUser}
            onChange={(e) => setFilters({ ...filters, searchUser: e.target.value })}
            placeholder="Search by customer name..."
            className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-100 rounded-xl outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400 focus:bg-white transition-all text-sm font-medium"
          />
        </div>

        {/* Vertical Divider (Hidden on mobile) */}
        <div className="hidden lg:block w-px h-8 bg-slate-200 mx-1"></div>

        {/* Status Dropdown */}
        <div className="flex-1 min-w-35 relative">
          <select
            value={filters.status}
            onChange={(e) => setFilters({ ...filters, status: e.target.value })}
            className="w-full appearance-none pl-4 pr-10 py-2.5 bg-slate-50 border border-slate-100 rounded-xl outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400 cursor-pointer text-sm font-semibold text-slate-700"
          >
            <option value="All">All Status</option>
            <option value="Pending">Pending</option>
             <option value="Working">Working</option>
            <option value="InProgress">In Progress</option>
            <option value="Resolved">Resolved</option>
            <option value="Rejected">Rejected</option>
          </select>
          <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={16} />
        </div>

        {/* Priority Dropdown */}
        <div className="flex-1 min-w-35 relative">
          <select
            value={filters.priority}
            onChange={(e) => setFilters({ ...filters, priority: e.target.value })}
            className="w-full appearance-none pl-4 pr-10 py-2.5 bg-slate-50 border border-slate-100 rounded-xl outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400 cursor-pointer text-sm font-semibold text-slate-700"
          >
            <option value="All">All Priority</option>
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
            <option value="Critical">Critical</option>
          </select>
          <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={16} />
        </div>

      </div>
    </div>
  );
};

export default Header;
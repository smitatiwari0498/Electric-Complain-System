const ComplaintFilters = ({
  activeFilter,
  setActiveFilter,
  searchTerm,
  setSearchTerm,
}) => {
  return (
   <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4 gap-4">
  <div className="flex space-x-6 overflow-x-auto md:overflow-x-visible pb-2">
    {["All", "Pending", "Solved"].map((status) => (
      <button
        key={status}
        onClick={() => setActiveFilter(status)}
        className={`shrink-0 text-sm font-medium ${
          activeFilter === status
            ? "border-b-2 border-blue-600 text-blue-600"
            : "text-gray-600"
        }`}
      >
        {status} Complaint
      </button>
    ))}
  </div>

  <input
    type="text"
    placeholder="Search complaint Category..."
    value={searchTerm}
    onChange={(e) => setSearchTerm(e.target.value)}
    className="border px-4 py-2 rounded-md w-full md:w-64"
  />
</div>
  );
};

export default ComplaintFilters;

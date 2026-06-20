// DashboardHeader.jsx
import { FaBell, FaSearch } from "react-icons/fa";

const DashboardHeader = () => {
  return (
    <header className="h-16 bg-blue-600 flex items-center justify-between px-6 text-white">
      <div className="flex items-center gap-3">
        <FaSearch />
        <input
          className="bg-blue-500 placeholder-white px-3 py-1 rounded outline-none"
          placeholder="Search complaints..."
        />
      </div>
      <FaBell />
    </header>
  );    
};

export default DashboardHeader;

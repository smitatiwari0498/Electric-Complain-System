import { Search, UserPlus } from "lucide-react";

const SearchBar = ({ searchTerm, setSearchTerm, onAddClick }) => {

  return (
    <div className="flex flex-col md:flex-row justify-between items-center gap-4 bg-white p-4 rounded-3xl shadow-sm border border-gray-100">

      <div className="relative w-full md:w-1/2">

        <Search
          className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
          size={18}
        />

        <input
          type="text"
          value={searchTerm || ""}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search technician by name or ID..."
          className="w-full pl-12 pr-4 py-3 bg-gray-50 rounded-2xl outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
        />

      </div>

     
    </div>
  );
};

export default SearchBar;
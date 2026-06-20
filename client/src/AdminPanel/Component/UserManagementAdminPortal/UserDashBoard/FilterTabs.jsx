import { useMemo } from "react";

const FilterTabs = ({ activeFilter, setFilter }) => {
  const filterOptions = useMemo(
    () => ["Daily", "Weekly", "Monthly", "Yearly"],
    []
  );

  return ( 
    <div className="flex items-center p-3 bg-white border border-gray-100 rounded-lg  shadow-lg">
      {filterOptions.map((option) => {
        const isActive = activeFilter === option;

        return (
          <button
            key={option}
            type="button"
            onClick={() => setFilter(option)}
            className={`px-5 py-2 text-sm font-medium rounded-md transition-all  ${
              isActive
                ? "bg-blue-600 text-white shadow-md"
                : "text-gray-400 hover:text-gray-700"
            }`}
          >
            {option}
          </button>
        );
      })}
    </div>
  );
};

export default FilterTabs;
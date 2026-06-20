import { useState, useMemo, useEffect } from "react";
import Pagination from "../CommonComponent/Pagination";
import StatsSection from "./StatsSection";
import SearchBar from "./SearchBar";
import StaffRowCard from "./StaffRowCard";

const StaffPerformance = ({
  staff = [],
  totalCount = 0,
  activeCount = 0,
  searchTerm = "",
  setSearchTerm,
  onAddClick,
}) => {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const filteredStaff = useMemo(() => {
    return staff
      .filter((employee) => {
        const fullName = `${employee.staff_first_name || ""} ${employee.staff_last_name || ""}`.toLowerCase();
        const staffId = employee.staff_id?.toString() || "";

        return (
          fullName.includes(searchTerm.toLowerCase()) ||
          staffId.includes(searchTerm)
        );
      })
      .sort((a, b) => {
        const nameA = (a.staff_first_name || "").toLowerCase();
        const nameB = (b.staff_first_name || "").toLowerCase();
        return nameA.localeCompare(nameB);
      });
  }, [staff, searchTerm]);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm]);

  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedStaff = filteredStaff.slice(startIndex, startIndex + itemsPerPage);

  return (
    <div className="space-y-6 p-4 bg-gray-50 min-h-screen">
      <StatsSection totalCount={totalCount} activeCount={activeCount} />

      <SearchBar
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        onAddClick={onAddClick}
      />

      <div className="flex flex-col gap-4">
        {paginatedStaff.length > 0 ? (
          paginatedStaff.map((employee) => (
            <StaffRowCard key={employee.staff_id} staff={employee} />
          ))
        ) : (
          <div className="bg-white p-10 rounded-3xl text-center border border-dashed border-gray-300">
            <p className="text-gray-500 font-medium">
              No staff members found in storage.
            </p>
            <p className="text-xs text-gray-400">
              Try adding a new staff member first.
            </p>
          </div>
        )}
      </div>

      <Pagination
        currentPage={currentPage}
        totalItems={filteredStaff.length}
        itemsPerPage={itemsPerPage}
        onPageChange={setCurrentPage}
      />
    </div>
  );
};

export default StaffPerformance;
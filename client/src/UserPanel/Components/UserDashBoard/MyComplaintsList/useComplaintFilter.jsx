import { useMemo, useState } from "react";

const useComplaintFilter = (complaints) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");
  const [sortConfig, setSortConfig] = useState({
    key: null,
    direction: "asc",
  });

  const handleSort = (key) => {
    setSortConfig((prev) => ({
      key,
      direction:
        prev.key === key && prev.direction === "asc"
          ? "desc"
          : "asc",
    }));
  };

  const filteredData = useMemo(() => {
    let data = [...complaints];

    if (activeFilter !== "All") {
      data = data.filter(
        (item) =>
          item.status?.toLowerCase() ===
          activeFilter.toLowerCase()
      );
    }

    if (searchTerm) {
      data = data.filter((item) =>
        item.complainType
          ?.toLowerCase()
          .includes(searchTerm.toLowerCase())
      );
    }

    if (sortConfig.key) {
      data.sort((a, b) => {
        const aValue = a[sortConfig.key]
          ?.toString()
          .toLowerCase();
        const bValue = b[sortConfig.key]
          ?.toString()
          .toLowerCase();

        if (aValue < bValue)
          return sortConfig.direction === "asc" ? -1 : 1;
        if (aValue > bValue)
          return sortConfig.direction === "asc" ? 1 : -1;
        return 0;
      });
    }

    return data;
  }, [complaints, searchTerm, activeFilter, sortConfig]);

  return {
    filteredData,
    searchTerm,
    setSearchTerm,
    activeFilter,
    setActiveFilter,
    sortConfig,
    handleSort,
  };
};

export default useComplaintFilter;

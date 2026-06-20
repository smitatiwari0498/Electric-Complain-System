import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

const Pagination = ({ totalItems, itemsPerPage, currentPage, onPageChange }) => {
  const totalPages = Math.ceil(totalItems / itemsPerPage);

  if (totalPages <= 1) return null;

  return (
    <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-4">
      <div className="text-sm text-gray-500">
        Showing <span className="font-bold text-gray-800">{(currentPage - 1) * itemsPerPage + 1}</span> to{" "}
        <span className="font-bold text-gray-800">{Math.min(currentPage * itemsPerPage, totalItems)}</span> of{" "}
        <span className="font-bold text-gray-800">{totalItems}</span>
      </div>

      <div className="flex items-center gap-1">
        <button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className="p-2 rounded-lg border border-gray-200 bg-white text-gray-600 disabled:opacity-40 disabled:bg-gray-50 hover:bg-gray-50 transition-all"
        >
          <FiChevronLeft className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-1 px-2">
          {[...Array(totalPages)].map((_, i) => {
            const pageNum = i + 1;
            // logic to show limited pages if totalPages is huge can be added here
            return (
              <button
                key={pageNum}
                onClick={() => onPageChange(pageNum)}
                className={`w-9 h-9 rounded-lg text-sm font-bold transition-all ${
                  currentPage === pageNum
                    ? "bg-blue-600 text-white shadow-lg shadow-blue-200"
                    : "bg-white text-gray-600 border border-transparent hover:border-gray-200 hover:bg-gray-50"
                }`}
              >
                {pageNum}
              </button>
            );
          })}
        </div>

        <button
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="p-2 rounded-lg border border-gray-200 bg-white text-gray-600 disabled:opacity-40 disabled:bg-gray-50 hover:bg-gray-50 transition-all"
        >
          <FiChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

export default Pagination;
import { useState, useMemo, useEffect } from "react";
import { FiEdit, FiTrash2, FiSearch, FiLayers } from "react-icons/fi";
import CategoryEdit from "./CategoryEdit";
import Pagination from "./Pagination";
import axios from "axios";

const CategoryTable = ({ categories = [] }) => {
  const [activeType, setActiveType] = useState("category");
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryList, setCategoryList] = useState([]);
  const [subCategoryList, setSubCategoryList] = useState([]);

  const [isEditOpen, setIsEditOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);

  const [showConfirm, setShowConfirm] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  const isSubCategory = activeType === "subcategory";

  // Normalize Categories
  useEffect(() => {
    const normalized = (categories || []).map((cat) => ({
      ...cat,
      id: cat.category_id || cat.cate_id,
      name: cat.category_name || cat.cate_name,
    }));
    setCategoryList(normalized);
  }, [categories]);

  // Fetch Subcategories
  useEffect(() => {
    const fetchAllSubCategories = async () => {
      try {
        const categoryRes = await axios.get(
          "http://localhost:5000/settings/categories",
        );
        const allCategories = categoryRes.data || [];
        console.log("allCategories", allCategories);
        const requests = allCategories.map((cat) =>
          axios.get(
            `http://localhost:5000/settings/sub-categories/${cat.category_id}`,
          ),
        );

        const responses = await Promise.all(requests);
        const allSubCategories = responses.flatMap((res) => res.data);

        const normalized = allSubCategories.map((sub) => ({
          ...sub,
          id: sub.subcat_id || sub.id,
          name: sub.subcat_name,
          category_id: sub.category_id,
          estimated_time: sub.estimated_time,
        }));

        setSubCategoryList(normalized);
      } catch (err) {
        console.error("Error fetching subcategories:", err);
      }
    };
    fetchAllSubCategories();
  }, []);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, activeType]);

  const filteredData = useMemo(() => {
    const source = isSubCategory ? subCategoryList : categoryList;
    return source.filter((item) =>
      (item?.name || "").toLowerCase().includes(searchTerm.toLowerCase()),
    );
  }, [searchTerm, isSubCategory, categoryList, subCategoryList]);

  const currentRows = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredData.slice(start, start + itemsPerPage);
  }, [filteredData, currentPage]);

  const handleEditClick = (item) => {
    setSelectedItem(item);
    setIsEditOpen(true);
  };

  const handleUpdateItem = (updatedItem) => {
   if (!updatedItem) return;

  setCategoryList((prev) =>
    prev.map((item) =>
      item.id === updatedItem.id
        ? { ...item, ...updatedItem } // clean merge
        : item
    )
  );
  };

  const handleDeleteClick = (id) => {
    setDeleteId(id);
    setShowConfirm(true);
  };

  const confirmDelete = async () => {
    try {
      if (isSubCategory) {
        await axios.delete(
          `http://localhost:5000/admin/delete-subcategory/${deleteId}`,
        );
        setSubCategoryList((prev) =>
          prev.filter((item) => item.id !== deleteId),
        );
      } else {
        await axios.delete(
          `http://localhost:5000/admin/delete-category/${deleteId}`,
        );
        setCategoryList((prev) => prev.filter((item) => item.id !== deleteId));
        setSubCategoryList((prev) =>
          prev.filter((item) => item.category_id !== deleteId),
        );
      }
    } catch (error) {
      console.error("Delete failed:", error);
    } finally {
      setShowConfirm(false);
      setDeleteId(null);
    }
  };

  // Fix for estimated_time object issue
  const formatEstimatedTime = (time) => {
    if (!time) return "--";
    if (typeof time === "object") {
      if (time.days) return `${time.days} days`;
      if (time.hours) return `${time.hours} hours`;
      return JSON.stringify(time);
    }
    return time;
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
      <div className="p-6 bg-white border-b border-gray-100 flex flex-col md:flex-row gap-4 justify-between items-center">
        <div className="relative w-full md:w-96">
          <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-5 w-5" />
          <input
            type="text"
            placeholder={`Search ${isSubCategory ? "sub-categories" : "categories"}...`}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-1 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all outline-none"
          />
        </div>

        <div className="flex bg-gray-100 p-1 rounded-xl">
          <button
            onClick={() => setActiveType("category")}
            className={`px-6 py-2 rounded-lg text-sm font-semibold ${
              !isSubCategory
                ? "bg-white text-blue-600 shadow-sm"
                : "text-gray-500"
            }`}
          >
            Categories
          </button>
          <button
            onClick={() => setActiveType("subcategory")}
            className={`px-6 py-2 rounded-lg text-sm font-semibold ${
              isSubCategory
                ? "bg-white text-blue-600 shadow-sm"
                : "text-gray-500"
            }`}
          >
            Sub Categories
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-gray-50 text-gray-600 text-xs uppercase font-bold tracking-wider">
              <th className="px-6 py-4">Sr No.</th>
              <th className="px-6 py-4">Name</th>
              {isSubCategory && (
                <>
                  <th className="px-6 py-4">Parent Category</th>
                  <th className="px-6 py-4">Est. Time</th>
                </>
              )}
              <th className="px-6 py-4">Description</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100">
            {currentRows.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-6 py-20 text-center">
                  <div className="flex flex-col items-center opacity-30">
                    <FiLayers className="h-12 w-12 mb-3" />
                    <p className="text-gray-500 text-lg">
                      No data matches your search
                    </p>
                  </div>
                </td>
              </tr>
            ) : (
              currentRows.map((item, index) => (
                <tr key={item.id || `${item.category_id}-${index}`}>
                  <td className="px-6 py-1 text-sm text-gray-400 font-medium">
                    {(currentPage - 1) * itemsPerPage + index + 1}
                  </td>

                  <td className="px-6 py-1">
                    <div className="text-sm font-bold text-gray-800 whitespace-pre-wrap max-w-[220px]">
                      {item.category_name || item.subcat_name}
                    </div>
                  </td>

                  {isSubCategory && (
                    <>
                      <td className="px-6 py-1">
                        <span className="inline-flex items-center px-2.5 py-1 rounded-md bg-blue-50 text-blue-700 text-[11px] font-bold border border-blue-100">
                          {categoryList.find(
                            (c) => c.category_id === item.category_id,
                          )?.category_name || "N/A"}
                        </span>
                      </td>

                      <td className="px-6 py-1 text-xs text-gray-600">
                        <span className="font-semibold">
                          {formatEstimatedTime(item.estimated_time)}
                        </span>
                      </td>
                    </>
                  )}

                  <td className="px-6 py-1">
                    <p className="text-sm text-gray-500 max-w-xs line-clamp-2">
                      {item.subcat_description || item.category_description || "No description provided"}
                    </p>
                  </td>

                  <td className="px-6 py-1 text-right">
                    <div className="flex justify-end gap-2">
                      <button onClick={() => handleEditClick(item)}>
                        <FiEdit className="h-4 w-4 text-blue-400" />
                      </button>
                      <button onClick={() => handleDeleteClick(item.id)}>
                        <FiTrash2 className="h-4 w-4 text-red-400" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <Pagination
        totalItems={filteredData.length}
        itemsPerPage={itemsPerPage}
        currentPage={currentPage}
        onPageChange={setCurrentPage}
      />

      <CategoryEdit
        isOpen={isEditOpen}
        onClose={() => setIsEditOpen(false)}
        onUpdate={handleUpdateItem}
        editItem={selectedItem}
        isSubCategory={isSubCategory}
        categories={categoryList}
      />
    </div>
  );
};

export default CategoryTable;

import { useState, useEffect } from "react";
import axios from "axios";

const CategoryEditModal = ({
  isOpen,
  onClose,
  onUpdate,
  editItem,
  isSubCategory,
  categories,
}) => {
  const [formState, setFormState] = useState(null);

  useEffect(() => {
    if (!editItem) return;

    const estimatedTimeData = editItem.estimated_time;

    let timeValue = "";
    let timeUnit = "Days";

    // Normalize estimated time
    if (typeof estimatedTimeData === "object" && estimatedTimeData !== null) {
      if ("days" in estimatedTimeData) {
        timeValue = estimatedTimeData.days;
        timeUnit = "Days";
      } else if ("hours" in estimatedTimeData) {
        timeValue = estimatedTimeData.hours;
        timeUnit = "Hours";
      } else if ("weeks" in estimatedTimeData) {
        timeValue = estimatedTimeData.weeks;
        timeUnit = "Weeks";
      }
    } else if (typeof estimatedTimeData === "string") {
      const match = estimatedTimeData.match(
        /^(\d+)\s*(days|hours|weeks|minutes)?$/i
      );

      if (match) {
        timeValue = match[1];

        const unit = match[2]?.toLowerCase();

        if (unit === "days") timeUnit = "Days";
        else if (unit === "hours") timeUnit = "Hours";
        else if (unit === "weeks") timeUnit = "Weeks";
        else timeUnit = "Minutes";
      }
    }

    setFormState({
      id: editItem.id || editItem.category_id || editItem.subcat_id,
      name:
        editItem.name ||
        editItem.category_name ||
        editItem.subcat_name ||
        "",
      parentCategory: editItem.category_id || "",
      estimatedTime: timeValue,
      estimatedTimeUnit: timeUnit,
      description: isSubCategory
        ? editItem.subcat_description || ""
        : editItem.category_description || "",
    });
  }, [editItem, isSubCategory]);

  if (!isOpen || !formState) return null;

  const handleChange = ({ target: { name, value } }) => {
    setFormState((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const formatEstimatedTime = (value, unit) => {
    if (!value) return null;

    const numericValue = Number(value);

    if (unit === "Days") return `${numericValue} days`;
    if (unit === "Hours") return `${numericValue} hours`;
    if (unit === "Weeks") return `${numericValue} weeks`;

    return `${numericValue} minutes`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const {
      id,
      name,
      description,
      estimatedTime,
      estimatedTimeUnit,
      parentCategory,
    } = formState;

    const formattedEstimatedTime = formatEstimatedTime(
      estimatedTime,
      estimatedTimeUnit
    );

    const payload = {
      name,
      description,
      estimated_time: formattedEstimatedTime,
      ...(isSubCategory && { category_id: parentCategory }),
    };

    try {
      const endpoint = isSubCategory
        ? `http://localhost:5000/settings/subcategory/${id}`
        : `http://localhost:5000/settings/category/${id}`;

      await axios.put(endpoint, payload);

      onUpdate?.({
        id,
        name,
        description,
        estimated_time: formattedEstimatedTime,
        ...(isSubCategory
          ? {
              category_id: parentCategory,
              subcat_description: description,
            }
          : {
              category_description: description,
            }),
      });

      onClose?.();
    } catch (error) {
      console.error("Error updating item:", error);
    }
  };

  const parentCategoryName = categories.find(
    (cat) => cat.category_id === formState.parentCategory
  )?.category_name;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm">
      <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl border border-gray-100 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
          <h2 className="text-xl font-bold text-gray-800">
            {isSubCategory ? "Edit Sub Category" : "Edit Category"}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 text-2xl"
          >
            &times;
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              {isSubCategory ? "Sub-Category Name" : "Category Name"}
            </label>
            <input
              type="text"
              name="name"
              value={formState.name || ""}
              onChange={handleChange}
              className="w-full border border-gray-300 px-4 py-2.5 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
              required
            />
          </div>

          {isSubCategory && (
            <div className="grid grid-cols-1 gap-5">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Parent Category
                </label>
                <input
                  type="text"
                  value={parentCategoryName || ""}
                  readOnly
                  className="w-full bg-gray-200 border border-gray-300 px-4 py-2.5 rounded-xl"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Estimated Delivery/Time
                </label>

                <div className="relative">
                  <input
                    type="text"
                    name="estimatedTime"
                    value={formState.estimatedTime || ""}
                    onChange={handleChange}
                    className="w-full border border-gray-300 px-4 py-2.5 pr-28 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
                  />

                  <select
                    name="estimatedTimeUnit"
                    value={formState.estimatedTimeUnit || "Days"}
                    onChange={handleChange}
                    className="absolute right-1 top-1/2 -translate-y-1/2 bg-blue-500 text-white text-sm py-2 px-3 rounded-lg"
                  >
                    <option value="Days">Days</option>
                    <option value="Hours">Hours</option>
                    <option value="Weeks">Weeks</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Description
            </label>
            <textarea
              name="description"
              rows="3"
              value={formState.description || ""}
              onChange={handleChange}
              className="w-full border border-gray-300 px-4 py-2.5 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none resize-none"
            />
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 text-sm font-semibold text-gray-600 bg-gray-100 rounded-xl"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 text-sm font-semibold text-white bg-blue-600 rounded-xl"
            >
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CategoryEditModal;
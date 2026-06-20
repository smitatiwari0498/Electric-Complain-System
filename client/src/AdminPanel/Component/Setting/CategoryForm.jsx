import { useState, useRef } from "react";
import { FiTag, FiClock, FiLayers, FiAlignLeft, FiPlus } from "react-icons/fi";

const CategoryForm = ({ type = "category", categories = [], onSubmit }) => {
  const isSubCategory = type === "subcategory";

  const initialState = {
    name: "",
    description: "",
    parentCategory: "",
    estimatedTimeValue: "",
    estimatedTimeUnit: "minutes",
  };

  const [formValues, setFormValues] = useState(initialState);
  const [isUnitDropdownOpen, setIsUnitDropdownOpen] = useState(false);

  const dropdownRef = useRef(null);

  const timeUnits = ["minutes", "hours", "days"];

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    setFormValues((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleUnitSelect = (selectedUnit) => {
    setFormValues((prev) => ({
      ...prev,
      estimatedTimeUnit: selectedUnit,
    }));

    setIsUnitDropdownOpen(false);
  };

 const handleSubmit = (e) => {
  e.preventDefault();

  if (isSubCategory) {
    const payload = {
      category_id: formValues.parentCategory || null,
      subcat_name: formValues.name?.trim(),
      subcat_description: formValues.description?.trim() || null,
      estimated_time: formValues.estimatedTimeValue
        ? Number(formValues.estimatedTimeValue)
        : null,
    };

    if (onSubmit) onSubmit(payload);
  } else {
    const simplePayload = {
      name: formValues.name?.trim(),
      description: formValues.description?.trim(),
    };

    if (onSubmit) onSubmit(simplePayload);
  }

  setFormValues(initialState);
};

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm space-y-6"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Name */}
        <div className="space-y-2">
          <label className="flex items-center text-sm font-semibold text-gray-700">
            <FiTag className="mr-2 text-blue-500" />
            {isSubCategory ? "Sub-Category Name" : "Category Name"}
            <span className="text-red-500 ml-1">*</span>
          </label>

          <input
            type="text"
            name="name"
            value={formValues.name}
            onChange={handleInputChange}
            className="w-full border border-gray-200 p-3 rounded-xl outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-gray-50/50"
            required
          />
        </div>

        {/* Estimated Time */}
        {isSubCategory && (
          <div className="space-y-2 relative" ref={dropdownRef}>
            <label className="flex items-center text-sm font-semibold text-gray-700">
              <FiClock className="mr-2 text-blue-500" />
              Resolution Time <span className="text-red-500 ml-1">*</span>
            </label>

            <div className="flex">
              <input
                type="number"
                name="estimatedTimeValue"
                value={formValues.estimatedTimeValue}
                onChange={handleInputChange}
                className="w-full border border-gray-200 p-3 rounded-l-xl outline-none focus:ring-2 focus:ring-blue-500/20"
                required
              />

              <button
                type="button"
                onClick={() => setIsUnitDropdownOpen((prev) => !prev)}
                className="bg-blue-600 text-white px-4 rounded-r-xl min-w-[110px]"
              >
                <span className="capitalize">
                  {formValues.estimatedTimeUnit}
                </span>
              </button>
            </div>

            {isUnitDropdownOpen && (
              <ul className="absolute right-0 mt-2 w-40 bg-white border rounded-xl shadow-xl z-30 py-2">
                {timeUnits.map((unit) => (
                  <li
                    key={unit}
                    onClick={() => handleUnitSelect(unit)}
                    className="px-4 py-2 hover:bg-blue-50 cursor-pointer capitalize text-sm"
                  >
                    {unit}
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>

      {/* Parent Category */}
      {isSubCategory && (
        <div className="space-y-2">
          <label className="flex items-center text-sm font-semibold text-gray-700">
            <FiLayers className="mr-2 text-blue-500" />
            Link to Parent Category <span className="text-red-500 ml-1">*</span>
          </label>

          <select
            name="parentCategory"
            value={formValues.parentCategory}
            onChange={handleInputChange}
            className="w-full border border-gray-200 p-3 rounded-xl"
            required
          >
            <option value="">-- Choose Category --</option>
            {categories.map((category) => (
              <option key={category.category_id} value={category.category_id}>
                {category.category_name}
              </option>
            ))}
          </select>
        </div>
      )}

      {/* Description */}
      <div className="space-y-2">
        <label className="flex items-center text-sm font-semibold text-gray-700">
          <FiAlignLeft className="mr-2 text-blue-500" />
          Description (Optional)
        </label>

        <textarea
          name="description"
          value={formValues.description}
          onChange={handleInputChange}
          rows={3}
          className="w-full border border-gray-200 p-3 rounded-xl"
        />
      </div>

      {/* Submit */}
      <div className="flex justify-end pt-4">
        <button
          type="submit"
          className="flex items-center bg-blue-600 text-white px-10 py-3.5 rounded-xl font-bold"
        >
          <FiPlus className="mr-2" />
          {isSubCategory ? "Create Sub-Category" : "Create Category"}
        </button>
      </div>
    </form>
  );
};

export default CategoryForm;
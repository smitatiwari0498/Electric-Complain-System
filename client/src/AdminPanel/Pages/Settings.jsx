import { useState, useEffect, useCallback } from "react";
import axios from "axios";
import { FiPlusCircle, FiMap } from "react-icons/fi";
import CategoryForm from "../Component/Setting/CategoryForm";
import CategoryTable from "../Component/Setting/CategoryTable";
import ZoneTableComponent from "../Component/Setting/ZoneTableComponent";

const Settings = () => {
  const [activeTab, setActiveTab] = useState("complaint");
  const [categoryList, setCategoryList] = useState([]);
  const [subCategoryList, setSubCategoryList] = useState([]);
  const [formType, setFormType] = useState("category");

  // Fetch categories (memoized to avoid unnecessary re-creation)
  const fetchCategories = useCallback(async () => {
    try {
      const { data } = await axios.get(
        "http://localhost:5000/settings/categories"
      );
      setCategoryList(data);
    } catch (error) {
      console.error("Error fetching categories:", error);
    }
  }, []);

  // Run only once on mount
  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  const tabs = [
    {
      id: "complaint",
      title: "Add Complaint",
      icon: <FiPlusCircle size={24} />,
      description: "Manage categories and subcategories",
    },
    {
      id: "categories",
      title: "Category List",
      icon: <FiPlusCircle size={24} />,
      description: "View and manage all categories and subcategories",
    },
    {
      id: "zone",
      title: "Zone Table",
      icon: <FiMap size={24} />,
      description: "Edit and manage zones",
    },
  ];

 const handleFormSubmit = async (formData) => {
  try {
    const endpoint =
      formType === "category"
        ? "http://localhost:5000/settings/add-category"
        : "http://localhost:5000/settings/add-subcategory";

    const payload =
      formType === "category"
        ? {
            category_name: formData.name,
            category_description: formData.description,
          }
        : formData;

    await axios.post(endpoint, payload);

    alert("Data added successfully!");
    await fetchCategories();
    setActiveTab("categories");
  } catch (error) {
    console.error("Error adding data:", error);
    alert("Server error: Unable to add data.");
  }
};

  return (
    <div className="p-4 md:p-10 bg-[#F9FAFB] min-h-screen">
      {/* Tabs */}
      <div className="flex flex-wrap gap-6 md:gap-10 justify-center mb-12">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;

          return (
            <div
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className="relative w-60 h-30 cursor-pointer"
            >
              <div
                className={`w-full h-full bg-white rounded-2xl p-5 flex flex-col items-center justify-center space-y-2 transition-all duration-300 relative overflow-hidden
                ${
                  isActive
                    ? "border-2 border-blue-500 shadow-[0_10px_20px_rgba(59,130,246,0.15)]"
                    : "border border-gray-300 hover:border-blue-400 shadow-sm"
                }`}
                style={{
                  boxShadow: isActive
                    ? "-13px 13px 0px #639ae0"
                    : "-15px 15px 0px #2e7adb",
                }}
              >
                <div
                  className={`absolute top-0 right-0 w-12 h-12 rounded-bl-full opacity-40 ${
                    isActive ? "bg-blue-500" : "bg-blue-100"
                  }`}
                />

                <div
                  className={`w-7 h-7 flex p-1 items-center justify-center rounded-full border-2
                  ${
                    isActive
                      ? "bg-blue-500 text-white border-blue-500"
                      : "bg-gray-50 text-blue-500 border-gray-100"
                  }`}
                >
                  {tab.icon}
                </div>

                <h2 className="text-lg font-extrabold text-[#1e4a6d]">
                  {tab.title}
                </h2>

                <p className="text-xs text-gray-600 text-center px-2">
                  {tab.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Content */}
      <div className="max-w-5xl mx-auto px-2">
        <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm p-4 space-y-6">
          
          {activeTab === "complaint" && (
            <>
              <div className="flex gap-4">
                <button
                  onClick={() => setFormType("category")}
                  className={`px-4 py-2 rounded ${
                    formType === "category"
                      ? "bg-blue-500 text-white"
                      : "bg-gray-200"
                  }`}
                >
                  Add Category
                </button>

                <button
                  onClick={() => setFormType("subcategory")}
                  className={`px-4 py-2 rounded ${
                    formType === "subcategory"
                      ? "bg-blue-500 text-white"
                      : "bg-gray-200"
                  }`}
                >
                  Add Sub Category
                </button>
              </div>

              <CategoryForm
                type={formType}
                categories={categoryList}
                onSubmit={handleFormSubmit}
              />
            </>
          )}

          {activeTab === "categories" && (
            <CategoryTable
              categories={categoryList}
              subCategories={subCategoryList}
              onUpdate={fetchCategories}
            />
          )}

          {activeTab === "zone" && <ZoneTableComponent />}
        </div>
      </div>
    </div>
  );
};

export default Settings;
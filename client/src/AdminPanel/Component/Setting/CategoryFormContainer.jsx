// CategoryFormContainer.jsx
import { useState, useMemo } from "react";
import CategoryForm from "./CategoryForm";
import CategoryTable from "./CategoryTable";

const CategoryFormContainer = () => {
  const [activeView, setActiveView] = useState("form");
  const [formType, setFormType] = useState("category");
  const [searchQuery, setSearchQuery] = useState("");

  const [categories, setCategories] = useState([
    { id: 1, name: "General", description: "" },
    { id: 2, name: "Technical", description: "" },
  ]);

  const [subCategories, setSubCategories] = useState([]);

  const handleSubmit = (data) => {
    if (formType === "category") {
      setCategories((prev) => [
        ...prev,
        {
          id: Date.now(),
          name: data.name,
          description: data.description,
        },
      ]);
    } else {
      setSubCategories((prev) => [
        ...prev,
        {
          id: Date.now(),
          ...data,
        },
      ]);
    }

    setActiveView("table");
  };

  const handleDelete = (id, type) => {
    if (type === "subcategory") {
      setSubCategories((prev) => prev.filter((item) => item.id !== id));
    } else {
      setCategories((prev) => prev.filter((item) => item.id !== id));
    }
  };

  const handleUpdate = (updatedItem, type) => {
    if (type === "subcategory") {
      setSubCategories((prev) =>
        prev.map((item) => (item.id === updatedItem.id ? updatedItem : item))
      );
    } else {
      setCategories((prev) =>
        prev.map((item) => (item.id === updatedItem.id ? updatedItem : item))
      );
    }
  };

  const filteredCategories = useMemo(() => {
    return categories.filter((item) =>
      item.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [categories, searchQuery]);

  const filteredSubCategories = useMemo(() => {
    return subCategories.filter((item) =>
      item.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [subCategories, searchQuery]);

  return (
    <div className="p-4 space-y-6">
      {/* Top Tabs */}
      <div className="flex gap-4">
        <button
          onClick={() => setActiveView("form")}
          className={`px-4 py-2 rounded ${
            activeView === "form" ? "bg-blue-500 text-white" : "bg-gray-200"
          }`}
        >
          Add Complaint
        </button>

        <button
          onClick={() => setActiveView("table")}
          className={`px-4 py-2 rounded ${
            activeView === "table" ? "bg-blue-500 text-white" : "bg-gray-200"
          }`}
        >
          Category List
        </button>
      </div>

      {/* Form */}
      {activeView === "form" && (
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
            categories={categories}
            onSubmit={handleSubmit}
          />
        </>
      )}

      {/* Table */}
      {activeView === "table" && (
        <CategoryTable
          categories={filteredCategories}
          subCategories={filteredSubCategories}
          rawCategories={categories}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onDelete={handleDelete}
          onUpdate={handleUpdate}
        />
      )}
    </div>
  );
};

export default CategoryFormContainer;
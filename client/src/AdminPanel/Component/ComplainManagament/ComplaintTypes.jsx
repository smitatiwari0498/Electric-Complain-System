import React, { useState } from "react";
import { FaPlus, FaEdit, FaTrash, FaCheck, FaTimes } from "react-icons/fa";

const ComplaintTypes = () => {
  const [types, setTypes] = useState([]);
  const [form, setForm] = useState({ category: "", sub: "" });

  const handleAdd = () => {
    if (!form.category || !form.sub) return;

    setTypes((prev) => [
      ...prev,
      { id: Date.now(), ...form, status: true },
    ]);

    setForm({ category: "", sub: "" });
  };

  const toggleStatus = (id) => {
    setTypes((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, status: !item.status }
          : item
      )
    );
  };

  return (
    <div className="bg-white p-4 rounded shadow">
      <div className="flex gap-2 mb-4">
        <input
          placeholder="Category"
          className="border p-2"
          value={form.category}
          onChange={(e) =>
            setForm({ ...form, category: e.target.value })
          }
        />
        <input
          placeholder="Sub Category"
          className="border p-2"
          value={form.sub}
          onChange={(e) =>
            setForm({ ...form, sub: e.target.value })
          }
        />
        <button
          onClick={handleAdd}
          className="bg-blue-600 text-white px-3 rounded"
        >
          <FaPlus />
        </button>
      </div>

      <table className="w-full">
        <thead className="bg-blue-600 text-white">
          <tr>
            <th>Category</th>
            <th>Sub</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {types.map((item) => (
            <tr key={item.id} className="border-b">
              <td>{item.category}</td>
              <td>{item.sub}</td>
              <td>{item.status ? "Active" : "Inactive"}</td>
              <td className="flex gap-2">
                <button onClick={() => toggleStatus(item.id)}>
                  {item.status ? <FaTimes /> : <FaCheck />}
                </button>
                <button>
                  <FaEdit />
                </button>
                <button>
                  <FaTrash />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ComplaintTypes;
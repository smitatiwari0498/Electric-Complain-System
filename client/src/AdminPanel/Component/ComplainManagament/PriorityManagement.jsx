import React, { useState } from "react";

const PriorityManagement = () => {
  const [priorities, setPriorities] = useState([]);
  const [priorityName, setPriorityName] = useState("");

  const handleAdd = () => {
    if (!priorityName) return;

    setPriorities((prev) => [
      ...prev,
      { id: Date.now(), name: priorityName, color: "blue" },
    ]);

    setPriorityName("");
  };

  return (
    <div className="bg-white p-4 rounded shadow">
      <div className="flex gap-2 mb-4">
        <input
          value={priorityName}
          onChange={(e) => setPriorityName(e.target.value)}
          placeholder="Priority Name"
          className="border p-2"
        />
        <button
          onClick={handleAdd}
          className="bg-blue-600 text-white px-3"
        >
          Add
        </button>
      </div>

      {priorities.map((item) => (
        <div
          key={item.id}
          className="flex justify-between border-b py-2"
        >
          <span>{item.name}</span>
          <span>{item.color}</span>
        </div>
      ))}
    </div>
  );
};

export default PriorityManagement;
    
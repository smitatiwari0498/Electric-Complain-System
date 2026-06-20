import { useRef, useState } from "react";
import { FaRegCopy, FaRegEdit } from "react-icons/fa";
import { MdDeleteForever } from "react-icons/md";

const ComplaintRow = ({ item, index, onDelete, onEdit }) => {
  const handleEditClick = () => {
    onEdit(item.id);
  };
  const getStatusStyle = (status) => {
    switch (status) {
      case "Pending":
        return "bg-yellow-100 text-yellow-700";
      case "Solved":
        return "bg-green-100 text-green-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };


const handleCopy = (id) => {
  const textElement = document.getElementById(`cmp-text-${id}`);
  
  // Text ko highlight (select) karne ke liye
  const range = document.createRange();
  range.selectNode(textElement);
  window.getSelection().removeAllRanges();
  window.getSelection().addRange(range);

  // Copy karne ke liye
  navigator.clipboard.writeText(textElement.innerText);
};

  return (
    <tr className="border-t border-gray-200 hover:bg-gray-50 text-[12.6px]">
      <td className="px-5">{index + 1}.</td>
      <td className="text-center py-4">
  <div className="inline-flex items-center justify-center gap-1">
    <span className="font-bold">CMP-</span>
    {/* Is span par ID di gayi hai highlight karne ke liye */}
    <span id={`cmp-text-${item.complaint_id}`} className="font-semibold">
      {item.complaint_id}
    </span>
    
    <button onClick={() => handleCopy(item.complaint_id)} className="ml-1">
      <FaRegCopy />
    </button>
  </div>
</td>

      <td>{item.category_name}</td>
      <td>{item.address}</td>
      <td>{new Date(item.createdAt).toLocaleDateString()}</td>
      <td>
        <span
          className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusStyle(
            item.status,
          )}`}
        >
          {item.status}
        </span>
      </td>
      <td className="p-4 text-center space-x-3">
        {/* Edit Button with Hover */}
        <button
          onClick={handleEditClick}
          className="text-blue-600 text-xl transition-all duration-200 hover:text-blue-800 hover:scale-110 active:scale-95"
        >
          <FaRegEdit />
        </button>

        {/* Delete Button with Hover */}
        <button
          onClick={() => onDelete(item.id)}
          className="text-red-600 text-xl transition-all duration-200 hover:text-red-800 hover:scale-110 active:scale-95"
        >
          <MdDeleteForever />
        </button>
      </td>
    </tr>
  );
};

export default ComplaintRow;

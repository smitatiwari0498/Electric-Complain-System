// StatusModal.jsx
import React from "react";

const StatusModal = ({ isOpen, onClose, onConfirm, zoneName, nextStatus }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="w-full max-w-sm bg-white rounded-2xl p-6 shadow-lg">
        <h2 className="text-xl text-center font-bold text-gray-800 mb-2 border-b border-gray-200    ">
          Change Status
        </h2>

        <p className="text-sm text-gray-600 mb-6">
          Are you sure you want to mark{" "}
          <span className="font-medium text-gray-800">{zoneName}</span> as{" "}
          <span className="font-medium capitalize text-blue-600">
            {nextStatus}
          </span>
          ?
        </p>

        <div className="flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-red-500 text-white hover:bg-red-600"
          >
            Cancel
          </button>

          <button
            onClick={onConfirm}
            className="px-4 py-2 rounded-lg bg-blue-500 text-white hover:bg-blue-600"
          >
            Confirm
          </button>
        </div>
      </div>
    </div>
  );
};

export default StatusModal;
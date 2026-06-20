import { useEffect, useState } from "react";
import { servicesData } from "../../../../assets/servicesData";

const EditComplaintModal = ({ isOpen, onClose, complaintId, onUpdate }) => {
  const [formData, setFormData] = useState({
    id: "",
    complainType: "",
    image: "",
    video: "",
  });

  useEffect(() => {
    if (!complaintId) return;

    const complaints = JSON.parse(localStorage.getItem("complaints")) || [];
    const selectedComplaint = complaints.find((item) => item.id === complaintId);

    if (selectedComplaint) {
      setFormData({
        id: selectedComplaint.id || "",
        complainType: selectedComplaint.complainType || "",
        image: selectedComplaint.image || "",
        video: selectedComplaint.video || "",
      });
    }
  }, [complaintId]);

  const handleInputChange = (e) => {
    const { name, value, files } = e.target;

    if (files?.length) {
      const previewURL = URL.createObjectURL(files[0]);
      setFormData((prev) => ({ ...prev, [name]: previewURL }));
      return;
    }

    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();

    const complaints = JSON.parse(localStorage.getItem("complaints")) || [];

    const updatedComplaints = complaints.map((item) =>
      item.id === complaintId ? formData : item
    );

    localStorage.setItem("complaints", JSON.stringify(updatedComplaints));
    onUpdate?.();
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
      <div className="bg-white w-full max-w-2xl border border-gray-300 rounded shadow">
        <div className="bg-blue-600 text-white text-center py-3 text-lg font-semibold">
          Complain Edit Form
        </div>

        <form onSubmit={handleFormSubmit} className="p-6 space-y-5">
          {/* Row wise fields */}
          <div className="space-y-4">
            <div>
              <label className="text-sm text-gray-700">Complain ID</label>
              <input
                type="text"
                value={formData.id}
                disabled
                className="w-full border border-gray-300 rounded px-3 py-2 bg-gray-100 text-sm"
              />
            </div>

            <div>
              <label className="text-sm text-gray-700">Complain Type</label>
              <select
                name="complainType"
                value={formData.complainType}
                onChange={handleInputChange}
                className="w-full border border-gray-300 rounded px-3 py-2 text-sm"
              >
                <option value="">Select Complaint Type</option>
                {servicesData.flatMap((category) =>
                  category.services.map((service, index) => (
                    <option key={index} value={service.title}>
                      {service.title}
                    </option>
                  ))
                )}
              </select>
            </div>
          </div>

          {/* Image + Video */}
          <div className="grid grid-cols-2 gap-5">
            {/* Image */}
            <div className="border border-gray-300 rounded p-4">
              <p className="text-sm text-gray-700 mb-2">Image Upload</p>

              <label
                htmlFor="imageUpload"
                className="flex items-center justify-between border border-dashed border-gray-300 rounded px-3 py-2 cursor-pointer hover:bg-gray-50"
              >
                <span className="text-sm text-gray-500">Click to choose file</span>
                <span className="bg-blue-600 text-white text-xs px-3 py-1 rounded">
                  Browse
                </span>
              </label>

              <input
                id="imageUpload"
                type="file"
                name="image"
                accept="image/*"
                onChange={handleInputChange}
                className="hidden"
              />

              {formData.image && (
                <div className="mt-3 border border-gray-300 h-36 flex items-center justify-center">
                  <img
                    src={formData.image}
                    alt="preview"
                    className="h-full object-contain"
                  />
                </div>
              )}
            </div>

            {/* Video */}
            <div className="border border-gray-300 rounded p-4">
              <p className="text-sm text-gray-700 mb-2">Video Upload</p>

              <label
                htmlFor="videoUpload"
                className="flex items-center justify-between border border-dashed border-gray-300 rounded px-3 py-2 cursor-pointer hover:bg-gray-50"
              >
                <span className="text-sm text-gray-500">Click to choose file</span>
                <span className="bg-blue-600 text-white text-xs px-3 py-1 rounded">
                  Browse
                </span>
              </label>

              <input
                id="videoUpload"
                type="file"
                name="video"
                accept="video/*"
                onChange={handleInputChange}
                className="hidden"
              />

              {formData.video && (
                <div className="mt-3 border border-gray-300 h-36 flex items-center justify-center">
                  <video src={formData.video} controls className="h-full" />
                </div>
              )}
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-3">
            <button
              type="button"
              onClick={onClose}
              className="bg-red-600 text-white px-6 py-2 rounded text-sm"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="bg-green-600 text-white px-6 py-2 rounded border border-green-700 text-sm"
            >
              Update
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditComplaintModal;
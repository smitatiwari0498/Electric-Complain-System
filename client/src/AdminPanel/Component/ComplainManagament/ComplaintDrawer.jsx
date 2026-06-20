import React, { useState, useEffect } from "react";
import { AiOutlineClose, AiOutlineUser } from "react-icons/ai";
import { FaUser, FaMapMarkerAlt, FaClock, FaTimes } from "react-icons/fa";

const ComplaintDrawer = ({ isOpen, onClose, complaint, onUpdate }) => {
  // 1. Local States for Form Inputs
  const [assignedStaff, setAssignedStaff] = useState("");
  const [status, setStatus] = useState("");
  const [remarks, setRemarks] = useState("");

  // 2. Sync local state when a new complaint is selected
  useEffect(() => {
    if (complaint) {
      setAssignedStaff(complaint.assignedTo || "");
      setStatus(complaint.status || "Pending");
      setRemarks(complaint.remarks || "");
    }
  }, [complaint]);

  if (!isOpen || !complaint) return null;

  // 3. Handle Save Function
  const handleSave = () => {
    const updatedData = {
      id: complaint.id,
      assignedTo: assignedStaff,
      status: status,
      remarks: remarks,
      lastUpdated: new Date().toLocaleTimeString(),
    };
    
    onUpdate(updatedData); // Ye parent component ko data bhejega
    onClose(); // Drawer close kar dega
  };


  const handleStatusChange = (newStatus) => {
  const updatedComplaint = {
    ...complaint,
    status: newStatus,
  };

  onUpdate(updatedComplaint);
  onClose();
};

  return (
    <div className="fixed inset-0 z-50 flex overflow-hidden">
      {/* Overlay with Blur */}
      <div 
        className="absolute inset-0 bg-black/20 backdrop-blur-[2px] transition-opacity" 
        onClick={onClose}
      ></div>

      {/* Drawer Container */}
      <div className="relative ml-auto w-full max-w-130 bg-white shadow-2xl h-full border-l border-gray-200 flex flex-col animate-slide-in">
        
        {/* Header Section */}
        <div className="p-5 border-b border-gray-100 flex justify-between items-center bg-white sticky top-0 z-10">
          <h2 className="text-xl font-bold text-gray-800">Complaint Details</h2>
          <button 
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-all"
          >
            <FaTimes size={20} />
          </button>
        </div>

        <div className="p-5 overflow-y-auto flex-1 space-y-6">
          {/* 1. User Info Card */}
          <div className="flex justify-between items-center shadow-lg bg-gray-50 p-4 rounded-2xl border border-gray-200">
            <div className="flex items-center gap-4 mb-3">
              <div className="bg-blue-600 text-white p-3 rounded-xl shadow-md">
                <FaUser size={20} />
              </div>
              <div>
                <p className="font-bold text-gray-800 text-lg leading-tight">{complaint.fullName}</p>
                <p className="text-sm text-gray-500 font-medium">{complaint.mobile}</p>
                <p className="text-sm text-gray-500 font-medium">{complaint.email}</p>
              </div>
            </div>
            <div className="flex items-center gap-2 text-sm text-blue-600 font-medium bg-blue-50 w-fit px-3 py-3  rounded-full border border-blue-100">
              <FaMapMarkerAlt size={12} /> {complaint.area || "Civil Lines"}
            </div>
          </div>

          {/* 2. Issue Description */}
          <div className="">
            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Issue Description</h3>
            <div className="p-3  bg-white border border-gray-200 rounded-xl shadow-lg">
              <p className="text-gray-700 text-sm leading-relaxed mb-3">
                {complaint.description || "No detailed description provided."}
              </p>
              <div className="w-full h-32 bg-gray-50 rounded-lg border-2 border-dashed border-gray-200 flex flex-col items-center justify-center text-gray-400">
                 {
                  (complaint.image.length>0?<img src={complaint.image[0]}/> : <p className="text-[10px] font-bold uppercase tracking-widest mt-1">No Image Attachment</p>
)
                 }
              </div>
            </div>
          </div>

          {/* 3. Modern Activity Timeline */}
          <div className="">
            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">Live Activity</h3>
            <div className="space-y-4 ml-2 border-l-2 border-gray-100 pl-4  ">
              <div className="relative">
                <div className="absolute -left-6.25 top-1 w-4 h-4 rounded-full border-4 border-white bg-blue-500 shadow-sm"></div>
                <p className="text-sm font-semibold text-gray-800">Complaint Registered</p>
                <p className="text-[10px] text-gray-400 font-bold uppercase">10:00 AM</p>
              </div>
              <div className="relative">
                <div className={`absolute -left-6.25 top-1 w-4 h-4 rounded-full border-4 border-white shadow-sm ${assignedStaff ? 'bg-blue-500' : 'bg-gray-300'}`}></div>
                <p className={`text-sm font-semibold ${assignedStaff ? 'text-gray-800' : 'text-gray-400'}`}>Assigned to Staff</p>
                <p className="text-[10px] text-gray-400 font-bold uppercase">{assignedStaff ? "11:30 AM" : "--:--"}</p>
              </div>
            </div>
          </div>

          {/* 4. Action Controls */}
          <div className="pt-4 border-t border-gray-200 space-y-4">
            <div>
              <label className="text-[10px] font-bold text-gray-500 mb-1 block uppercase">Assign Technician</label>
              <select 
                value={assignedStaff}
                onChange={(e) => setAssignedStaff(e.target.value)}
                className="w-full border border-gray-200 p-2.5 rounded-xl text-sm focus:ring-2 focus:ring-blue-100 outline-none transition-all cursor-pointer bg-white"
              >
                <option value="">Unassigned</option>
                <option value="Technician 1">Technician 1 (Electrician)</option>
                <option value="Technician 2">Technician 2 (Line Man)</option>
              </select>
            </div>

            <div>
              <label className="text-[10px] font-bold text-gray-500 mb-1 block uppercase">Update Status</label>
              <select 
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className={`w-full border border-gray-200 p-2.5 rounded-xl text-sm font-bold focus:ring-2 focus:ring-blue-100 outline-none cursor-pointer bg-white ${
                  status === "Resolved" ? "text-green-600" : status === "In-Progress" ? "text-blue-600" : "text-red-500"
                }`}
              >
                <option value="Pending">Pending</option>
                <option value="In-Progress">In-Progress</option>
                <option value="Resolved">Resolved</option>
              </select>
            </div>

            <div>
              <label className="text-[10px] font-bold text-gray-500 mb-1 block uppercase">Closing Remarks</label>
              <textarea
                value={remarks}
                onChange={(e) => setRemarks(e.target.value)}
                placeholder="Write details of work done..."
                className="w-full border border-gray-200 p-3 rounded-xl text-sm min-h-25 focus:ring-2 focus:ring-blue-100 outline-none resize-none"
              />
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-5 border-t border-gray-100 bg-gray-50 flex gap-3">
          <button 
            onClick={handleSave}
            className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl shadow-lg shadow-blue-100 transition-all active:scale-95 flex items-center justify-center gap-2"
          >
            Save Changes
          </button>
          <button
            onClick={onClose}
            className="px-6 border border-gray-200 bg-white text-gray-500 font-bold py-3 rounded-xl hover:bg-gray-100 transition-all"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default ComplaintDrawer;
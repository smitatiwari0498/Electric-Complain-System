// import React, { useEffect, useState, useMemo } from "react";
// import { getComplaints } from "../../../UserPanel/Components/UserDashBoard/Complain/Utils/storage.js";
// import ComplaintDrawer from "./ComplaintDrawer";
// import Pagination from "../StaffManagement/CommonComponent/Pagination";

// const ITEMS_PER_PAGE = 6;



// const AllComplaints = () => {
//   const [complaints, setComplaints] = useState([]);
//   const [selectedIds, setSelectedIds] = useState([]);
//   const [activeComplaint, setActiveComplaint] = useState(null);
//   const [isDrawerOpen, setIsDrawerOpen] = useState(false);
//   const [currentPage, setCurrentPage] = useState(1);
//   const [searchTerm, setSearchTerm] = useState("");



//   const filteredComplaints = useMemo(() => {
//     return complaints.filter((item) =>
//       item.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       item.complainType.toLowerCase().includes(searchTerm.toLowerCase())
//     );
//   }, [complaints, searchTerm]);

//   const paginatedComplaints = useMemo(() => {
//     return filteredComplaints.slice(
//       (currentPage - 1) * ITEMS_PER_PAGE,
//       currentPage * ITEMS_PER_PAGE
//     );
//   }, [filteredComplaints, currentPage]);

//   const isAllSelected =
//     paginatedComplaints.length > 0 &&
//     paginatedComplaints.every((item) => selectedIds.includes(item.id));

//   const handleSelectAll = () => {
//     if (isAllSelected) {
//       setSelectedIds((prev) =>
//         prev.filter((id) => !paginatedComplaints.some((item) => item.id === id))
//       );
//     } else {
//       setSelectedIds((prev) => [
//         ...new Set([...prev, ...paginatedComplaints.map((item) => item.id)]),
//       ]);
//     }
//   };

//   const toggleSelect = (id) => {
//     setSelectedIds((prev) =>
//       prev.includes(id)
//         ? prev.filter((itemId) => itemId !== id)
//         : [...prev, id]
//     );
//   };

//   const handleRowClick = (complaint) => {
//     setActiveComplaint(complaint);
//     setIsDrawerOpen(true);
//   };

//   const getStatusStyles = (status) => {
//     if (status === "Resolved") return "bg-green-100 text-green-700";
//     if (status === "Pending") return "bg-yellow-100 text-yellow-700";
//     return "bg-red-100 text-red-600";
//   };

//   const updateComplaintStatus = (updatedComplaint) => {
//     const updatedList = complaints.map((item) =>
//       item.id === updatedComplaint.id ? updatedComplaint : item
//     );

//     setComplaints(updatedList);
//     setActiveComplaint(updatedComplaint); // drawer data refresh

//     localStorage.setItem("complaints", JSON.stringify(updatedList));
//   };

//   // return (
//   //   <div className="bg-white p-5 rounded-2xl shadow-md">
//   //     <div className="flex justify-between items-center mb-8 m-4">
//   //       <h1 className="font-bold text-3xl">All Complaints</h1>

//   //       {selectedIds.length > 0 && (
//   //         <div className="flex gap-3">
//   //           <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm">
//   //             Assign
//   //           </button>
//   //           <button className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm">
//   //             Resolve
//   //           </button>
//   //           <button className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg text-sm">
//   //             Delete
//   //           </button>
//   //         </div>
//   //       )}

//   //       <input
//   //         type="text"
//   //         placeholder="Search..."
//   //         value={searchTerm}
//   //         onChange={(e) => {
//   //           setSearchTerm(e.target.value);
//   //           setCurrentPage(1);
//   //         }}
//   //         className="w-64 px-4 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-gray-200"
//   //       />
//   //     </div>

//   //     <div className="overflow-x-auto rounded-xl border border-gray-200">
//   //       <table className="w-full text-sm">
//   //         <thead className="bg-blue-700 text-white">
//   //           <tr>
//   //             <th className="p-3 w-12 text-center">
//   //               <input
//   //                 type="checkbox"
//   //                 checked={isAllSelected}
//   //                 onChange={handleSelectAll}
//   //                 className="w-4 h-4 cursor-pointer accent-white"
//   //               />
//   //             </th>
//   //             <th className="p-3 text-left">ID</th>
//   //             <th className="p-3 text-left">User</th>
//   //             <th className="p-3 text-left">Type</th>
//   //             <th className="p-3 text-left">Status</th>
//   //             <th className="p-3 text-left">Created At</th>
//   //           </tr>
//   //         </thead>

//   //         <tbody>
//   //           {paginatedComplaints.length > 0 ? (
//   //             paginatedComplaints.map((complaint, index) => (
//   //               <tr
//   //                 key={complaint.id || index}
//   //                 onClick={() => handleRowClick(complaint)}
//   //                 className="hover:bg-gray-50 cursor-pointer border-b border-gray-300"
//   //               >
//   //                 <td
//   //                   className="p-3 text-center"
//   //                   onClick={(e) => e.stopPropagation()}
//   //                 >
//   //                   <input
//   //                     type="checkbox"
//   //                     checked={selectedIds.includes(complaint.id)}
//   //                     onChange={() => toggleSelect(complaint.id)}
//   //                     className="w-4 h-4 cursor-pointer"
//   //                   />
//   //                 </td>

//   //                 <td className="p-3">{complaint.id}</td>
//   //                 <td className="p-3">{complaint.fullName}</td>
//   //                 <td className="p-3">{complaint.complainType}</td>

//   //                 <td className="p-3">
//   //                   <span className={`px-2 py-1 rounded-full text-xs ${getStatusStyles(complaint.status)}`}>
//   //                     {complaint.status}
//   //                   </span>
//   //                 </td>

//   //                 <td className="p-3">{complaint.created_at}</td>
//   //               </tr>
//   //             ))
//   //           ) : (
//   //             <tr>
//   //               <td colSpan="6" className="text-center py-6 text-gray-500">
//   //                 No complaints found
//   //               </td>
//   //             </tr>
//   //           )}
//   //         </tbody>
//   //       </table>
//   //     </div>

//   //     <Pagination
//   //       currentPage={currentPage}
//   //       totalItems={filteredComplaints.length}
//   //       itemsPerPage={ITEMS_PER_PAGE}
//   //       onPageChange={setCurrentPage}
//   //     />

//   //     <ComplaintDrawer
//   //       isOpen={isDrawerOpen}
//   //       onClose={() => setIsDrawerOpen(false)}
//   //       complaint={activeComplaint}
//   //       onUpdate={updateComplaintStatus}
//   //     />
//   //   </div>
//   // );
// };

// export default AllComplaints;
import { useState, useEffect } from "react";
import { Search, UserX, UserCheck } from "lucide-react";
import ConfirmModal from "../../StaffManagement/CommonComponent/ConfirmModal.jsx";
import Pagination from "../../StaffManagement/CommonComponent/Pagination.jsx";
import UserDrawer from "./UserDrawer.jsx";

const UserList = ({ userList, allComplaints = [] }) => {
  const [searchValue, setSearchValue]     = useState("");
  const [currentPage, setCurrentPage]     = useState(1);
  const [selectedUser, setSelectedUser]   = useState(null);
  const [activeTab, setActiveTab]         = useState("Profile");
  const [isModalOpen, setIsModalOpen]     = useState(false);

  const itemsPerPage = 6;
  //console.log("s"+allComplaints);
  const filteredUsers = userList.filter(
    (user) =>
      user.user_name?.toLowerCase().includes(searchValue.toLowerCase()) ||
      user.mobile_number?.includes(searchValue)
  );

  useEffect(() => {
    const totalPages = Math.ceil(filteredUsers.length / itemsPerPage);
    if (currentPage > totalPages) setCurrentPage(1);
  }, [filteredUsers, currentPage]);

  const lastItemIndex  = currentPage * itemsPerPage;
  const firstItemIndex = lastItemIndex - itemsPerPage;
  const currentUsers   = filteredUsers.slice(firstItemIndex, lastItemIndex);

  const handleRowClick = (user) => {
    setSelectedUser(user);
    setActiveTab("Profile");
  };

  const handleStatusClick = (user) => {
    setSelectedUser(user);
    setIsModalOpen(true);
  };

  return (
    <div className="p-4 md:p-6 bg-gray-50 min-h-screen flex">
      <div className="flex-1 bg-white rounded-xl shadow-md border border-gray-200 overflow-hidden">

        {/* HEADER */}
        <div className="p-6 border-b border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4">
          <h2 className="text-2xl font-extrabold text-slate-800">All User List</h2>
          <div className="relative w-full md:w-96">
            <input
              type="text"
              placeholder="Search by Name or Mobile..."
              className="w-full pl-11 pr-4 py-2.5 bg-gray-50 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
              onChange={(e) => {
                setSearchValue(e.target.value);
                setCurrentPage(1);
              }}
            />
            <Search className="absolute left-4 top-3 text-gray-400" size={20} />
          </div>
        </div>

        {/* TABLE */}
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 text-slate-600 text-xs uppercase tracking-wider">
                <th className="px-6 py-4 font-bold">Sr. No</th>
                <th className="px-6 py-4 font-bold">Name</th>
                <th className="px-6 py-4 font-bold">Mobile</th>
                <th className="px-6 py-4 font-bold">Address</th>
                <th className="px-6 py-4 font-bold text-center">Complaints</th>
                <th className="px-6 py-4 font-bold text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {currentUsers.map((user, index) => (
                <tr
                  key={user?.mobile_number || index}
                  className="hover:bg-gray-50 cursor-pointer"
                  onClick={() => handleRowClick(user)}
                >
                  <td className="px-6 py-4 text-gray-500 font-medium">
                    {firstItemIndex + index + 1}.
                  </td>
                  <td className="px-6 py-4 font-bold text-slate-700">
                    {user.user_name || "—"}
                  </td>
                  <td className="px-6 py-4 text-gray-600">
                    {user.mobile_number || "—"}
                  </td>
                  <td className="px-6 py-4 text-gray-600">
                    {user.address || "—"}
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className="px-3 py-1 rounded-full text-xs font-bold bg-blue-100 text-blue-700">
                      {user.total_complaints || 0}
                    </span>
                  </td>
                  <td
                    className="px-6 py-4 text-center"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <button
                      onClick={() => handleStatusClick(user)}
                      className="p-2 rounded-lg text-red-500 hover:bg-red-50"
                    >
                      <UserX size={20} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <Pagination
          currentPage={currentPage}
          totalItems={filteredUsers.length}
          itemsPerPage={itemsPerPage}
          onPageChange={setCurrentPage}
        />
      </div>

      {/* DRAWER */}
      {selectedUser && (
        <UserDrawer
          selectedUser={selectedUser}
          setSelectedUser={setSelectedUser}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          allComplaints={allComplaints}
        />
      )}

      {/* MODAL */}
      {isModalOpen && (
        <ConfirmModal
          title="Confirm Action"
          message="Are you sure?"
          onCancel={() => setIsModalOpen(false)}
          onConfirm={() => setIsModalOpen(false)}
        />
      )}
    </div>
  );
};

export default UserList;
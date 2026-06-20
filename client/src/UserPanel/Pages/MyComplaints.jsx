import { useEffect, useState } from "react";
import ComplaintFilters from "./../Components/UserDashBoard/MyComplaintsList/ComplaintFilters";
import ComplaintTable from "./../Components/UserDashBoard/MyComplaintsList/ComplaintTable";
import useComplaintFilter from "./../Components/UserDashBoard/MyComplaintsList/useComplaintFilter";
import { Link } from "react-router-dom";
import axios from "axios";

const MyComplaints = () => {
  const [complaints, setComplaints] = useState([]);
const fetchComplaints = async () => {
    try {
      const token = localStorage.getItem("token");


const response = await axios.get(
  "http://localhost:5000/complaints/getAllComplaints",
  {
    headers: {
      Authorization: `Bearer ${ token } `,
    },
  }
);

console.log("Complaints:", response.data);

setComplaints(response.data.complaints);
    } catch (error) {
      console.error(
        "Fetch Complaints Error:",
        error.response?.data || error.message
      );
    }
  };

  useEffect(() => {
   
fetchComplaints()
    
  }, []);

  const handleDelete = (id) => {
    const updated = complaints.filter((item) => item.id !== id);
    setComplaints(updated);
    localStorage.setItem("complaints", JSON.stringify(updated));
  };

  const {
    filteredData,
    searchTerm,
    setSearchTerm,
    activeFilter,
    setActiveFilter,
    sortConfig,
    handleSort,
  } = useComplaintFilter(complaints);

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
        <h2 className="text-2xl font-bold">My Complaint List</h2>
        <Link to="/complaintForm" className="self-start sm:self-auto">
          <button className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition">
            + Add Complaint
          </button>
        </Link>
      </div>

      <ComplaintFilters
        activeFilter={activeFilter}
        setActiveFilter={setActiveFilter}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
      />

      <ComplaintTable
        data={filteredData}
        handleSort={handleSort}
        sortConfig={sortConfig}
        onDelete={handleDelete}
      />
    </div>
  );
};

export default MyComplaints;

import { useEffect, useState } from "react";
import { getComplaints, saveComplaints } from "../utils/storage";

const ComplaintList = () => {
  const [complaints, setComplaints] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    setComplaints(getComplaints());
  }, []);

  const handleDelete = (id) => {
    const updated = complaints.filter((item) => item.id !== id);
    saveComplaints(updated);
    setComplaints(updated);
  };

  const filtered = complaints.filter(
    (c) =>
      c.fullName.toLowerCase().includes(search.toLowerCase()) ||
      c.zone.toLowerCase().includes(search.toLowerCase()) ||
      c.status.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h2>Complaint List</h2>

      <input
        placeholder="Search by name, zone, status"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {filtered.map((item) => (
        <div key={item.id}>
          <p>{item.fullName}</p>
          <p>{item.zone}</p>
          <p>{item.status}</p>
          <button onClick={() => handleDelete(item.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
};

export default ComplaintList;

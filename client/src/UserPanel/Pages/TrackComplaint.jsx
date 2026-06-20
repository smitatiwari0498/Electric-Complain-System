import { useState } from "react";
import { FaSearch, FaCheckCircle, FaExclamationTriangle } from "react-icons/fa";
import axios from "axios";


const TrackComplaint = () => {
  const [complaintId, setComplaintId] = useState("");
  const [statusData, setStatusData] = useState(null);
  const [error, setError] = useState("");

  const handleTrack = async (e) => {
    e.preventDefault();
    setError("");
    setStatusData(null);

    // Input ko trim karein taaki extra spaces remove ho jayein
    const searchId = complaintId.trim();
    if (!searchId) return;

    try {

      //NEW ADD: Backend API call
      const res = await axios.get(
        `http://localhost:5000/complaints/${searchId}`
      );

      const found = res.data.complaint;

      console.log(found);

      if (found) {
        setStatusData({
          ...found,
          history: [
            {
              step: "Complaint Registered",
              date: found.created_at || "Just Now",
              done: true,
            },
            {
              step: "Verification",
              date: found.status === "Pending" ? "In Process" : "Completed",
              done: found.status !== "Pending",
            },
            {
              step: "Technician Working",
              date:
                found.status === "Working"
                  ? "Working"
                  : found.status === "Resolved"
                    ? "Completed"
                    : "Waiting",
              done: ["Working", "Resolved"].includes(found.status),
            },
            {
              step: "Resolved",
              date:
                found.status === "Resolved"
                  ? found.resolved_at || "Completed"
                  : "Waiting",
              done: found.status === "Resolved",
            },
          ],
        });
      } else {
        setError("Opps! Is ID se koi complaint nahi mili.");
      }

    } catch (error) {
      console.error(error);
      setError("Opps! Is ID se koi complaint nahi mili.");
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-4 animate-fadeIn">
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 mb-6">
        <form
          onSubmit={handleTrack}
          className="flex flex-col sm:flex-row gap-3"
        >
          <input
            type="text"
            placeholder="Complaint ID dalein..."
            value={complaintId}
            onChange={(e) => setComplaintId(e.target.value)}
            className="flex-1 px-4 py-3 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-all active:scale-95"
          >
            <FaSearch /> Track
          </button>
        </form>
        {error && (
          <p className="text-red-500 mt-3 text-sm flex items-center gap-2">
            <FaExclamationTriangle /> {error}
          </p>
        )}
      </div>

      {statusData && (
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <div className="mb-8 border-b pb-4 flex justify-between items-center">
            <div>
              <h3 className="text-lg font-bold text-gray-800">
                CMP-{statusData.complaint_id}
              </h3>

              <p className="text-sm text-gray-500 font-medium uppercase tracking-wider">
                {statusData.type_name}
              </p>
            </div>

            <span
              className={`px-4 py-1.5 rounded-full text-xs font-bold ${statusData.status === "Solved"
                ? "bg-green-100 text-green-700"
                : "bg-yellow-100 text-yellow-700"
                }`}
            >
              {statusData.status}
            </span>
          </div>

          {/* Complaint Full Details */}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-8">

            <div className="bg-gray-50 p-4 rounded-xl">
              <p className="text-xs text-gray-500 font-semibold">
                Complaint ID
              </p>

              <p className="font-bold text-gray-800">
                CMP-{statusData.complaint_id}
              </p>
            </div>

            <div className="bg-gray-50 p-4 rounded-xl">
              <p className="text-xs text-gray-500 font-semibold">
                Complaint Type
              </p>

              <p className="font-bold text-gray-800">
                {statusData.type_name}
              </p>
            </div>

            <div className="bg-gray-50 p-4 rounded-xl">
              <p className="text-xs text-gray-500 font-semibold">
                Priority
              </p>

              <p className="font-bold text-gray-800">
                {statusData.priority}
              </p>
            </div>

            <div className="bg-gray-50 p-4 rounded-xl">
              <p className="text-xs text-gray-500 font-semibold">
                Zone
              </p>

              <p className="font-bold text-gray-800">
                {statusData.zone_name}
              </p>
            </div>

            <div className="bg-gray-50 p-4 rounded-xl">
              <p className="text-xs text-gray-500 font-semibold">
                Mobile Number
              </p>

              <p className="font-bold text-gray-800">
                {statusData.mobile_number}
              </p>
            </div>

            <div className="bg-gray-50 p-4 rounded-xl">
              <p className="text-xs text-gray-500 font-semibold">
                Estimated Time
              </p>

              <p className="font-bold text-gray-800">
                {statusData.estimated_time} Minutes
              </p>
            </div>

            <div className="bg-gray-50 p-4 rounded-xl">
              <p className="text-xs text-gray-500 font-semibold">
                Citizen Name
              </p>

              <p className="font-bold text-gray-800">
                {statusData.first_name} {statusData.last_name}
              </p>
            </div>

            <div className="bg-gray-50 p-4 rounded-xl">
              <p className="text-xs text-gray-500 font-semibold">
                Registered Date
              </p>

              <p className="font-bold text-gray-800">
                {new Date(statusData.created_at).toLocaleString()}
              </p>
            </div>

            <div className="bg-gray-50 p-4 rounded-xl md:col-span-2">
              <p className="text-xs text-gray-500 font-semibold">
                Address
              </p>

              <p className="font-bold text-gray-800">
                {statusData.address}
              </p>
            </div>

            <div className="bg-gray-50 p-4 rounded-xl md:col-span-2">
              <p className="text-xs text-gray-500 font-semibold">
                Description
              </p>

              <p className="font-bold text-gray-800">
                {statusData.description}
              </p>
            </div>

          </div>

          <div className="space-y-8 relative">
            {statusData.history.map((item, index) => (
              <div key={index} className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center z-10 ${item.done
                      ? "bg-green-500 text-white"
                      : "bg-gray-200 text-gray-400"
                      }`}
                  >
                    {item.done ? (
                      <FaCheckCircle size={16} />
                    ) : (
                      <span className="text-xs">{index + 1}</span>
                    )}
                  </div>

                  {index !== statusData.history.length - 1 && (
                    <div
                      className={`w-0.5 h-full min-h-10 ${item.done ? "bg-green-500" : "bg-gray-200"
                        }`}
                    />
                  )}
                </div>

                <div className="pb-4">
                  <p
                    className={`font-bold text-sm ${item.done ? "text-gray-800" : "text-gray-400"
                      }`}
                  >
                    {item.step}
                  </p>

                  <p className="text-xs text-gray-400 font-medium">
                    {item.date}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default TrackComplaint;
// ZoneTableComponent.jsx
import { useState } from "react";
import StatusModal from "./StatusModal";

const ZoneTableComponent = () => {
  const [zones, setZones] = useState([
    { id: 1, name: "West Zone", status: "active" },
    { id: 2, name: "East Zone", status: "inactive" },
    { id: 3, name: "North Zone", status: "active" },
    { id: 4, name: "South Zone", status: "active" },
    { id: 5, name: "Central Zone", status: "inactive" },
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedZone, setSelectedZone] = useState(null);

  const handleStatusClick = (zone) => {
    setSelectedZone(zone);
    setIsModalOpen(true);
  };

  const handleConfirm = () => {
    setZones((prev) =>
      prev.map((zone) =>
        zone.id === selectedZone.id
          ? {
              ...zone,
              status: zone.status === "active" ? "inactive" : "active",
            }
          : zone
      )
    );

    setIsModalOpen(false);
    setSelectedZone(null);
  };

  const nextStatus =
    selectedZone?.status === "active" ? "inactive" : "active";

  return (
    <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm max-w-3xl mx-auto">
      <h3 className="text-xl font-bold mb-6 text-[#1e4a6d]">
        Zone Management
      </h3>

      <div className="overflow-hidden rounded-xl border border-gray-100">
        <table className="w-full text-left">
          <thead className="bg-gray-50 text-[#1e4a6d]">
            <tr>
              <th className="p-4 font-bold">Zone ID</th>
              <th className="p-4 font-bold">Zone Name</th>
              <th className="p-4 font-bold text-center">Status</th>
              <th className="p-4 font-bold text-center">Action</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-50">
            {zones.map((zone) => (
              <tr
                key={zone.id}
                className="hover:bg-blue-50/30 transition-colors"
              >
                <td className="p-4 text-gray-600">
                  #{String(zone.id).padStart(2, "0")}
                </td>

                <td className="p-4 text-gray-700 font-medium">
                  {zone.name}
                </td>

                <td className="p-4 text-center">
                  <span
                    className={`px-3 py-1 text-xs rounded-full ${
                      zone.status === "active"
                        ? "bg-green-100 text-green-600"
                        : "bg-red-100 text-red-500"
                    }`}
                  >
                    {zone.status}
                  </span>
                </td>

                <td className="p-4 text-center">
                  <button
                    onClick={() => handleStatusClick(zone)}
                    className={`px-3 py-2 rounded-lg text-xs font-medium ${
                      zone.status === "active"
                        ? "bg-red-600 text-white hover:bg-red-700"
                        : "bg-green-600 text-white hover:bg-green-700"
                    }`}
                  >
                    {zone.status === "active"
                      ? "Deactivate"
                      : "Activate"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <StatusModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onConfirm={handleConfirm}
        zoneName={selectedZone?.name}
        nextStatus={nextStatus}
      />
    </div>
  );
};

export default ZoneTableComponent;
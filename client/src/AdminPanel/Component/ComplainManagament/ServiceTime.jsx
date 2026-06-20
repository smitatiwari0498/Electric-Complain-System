
import React, { useState } from "react";

const ServiceTime = () => {
  const [slaData] = useState([
    { priority: "High", time: 24 },
    { priority: "Medium", time: 48 },
    { priority: "Low", time: 72 },
  ]);

  return (
    <div className="bg-white p-4 rounded shadow">
      {slaData.map((item, index) => (
        <div
          key={index}
          className="flex justify-between border-b py-2"
        >
          <span>{item.priority}</span>
          <span>{item.time} hrs</span>
        </div>
      ))}
    </div>
  );
};

export default ServiceTime;
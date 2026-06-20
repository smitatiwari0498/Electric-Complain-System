import React from "react";
import {
  FaBolt,
  FaLightbulb,
  FaBroadcastTower,
  FaChargingStation,
  FaExclamationTriangle,
  FaTools,
  FaFileInvoice,
  FaPlusCircle,
  FaVolumeUp,
  FaPlug,
} from "react-icons/fa";

const ComplaintCategories = () => {
 const complaints = [
  {
    icon: <FaLightbulb className="text-2xl text-indigo-500" />,
    title: "Street Light Not Working",
    description: "The street light is not turning on at all",
  },
  {
    icon: <FaLightbulb className="text-2xl text-yellow-500" />,
    title: "Street Light Blinking or Dim",
    description: "The light is blinking frequently or giving low brightness",
  },
  {
    icon: <FaBolt className="text-2xl text-red-500" />,
    title: "Complete Power Cut",
    description: "Electricity supply is completely down in the area",
  },
  {
    icon: <FaBolt className="text-2xl text-orange-500" />,
    title: "Frequent Power Failure",
    description: "Electricity is going on and off repeatedly",
  },
  {
    icon: <FaChargingStation className="text-2xl text-blue-500" />,
    title: "Low Voltage Problem",
    description: "Fans and appliances are not working properly",
  },
  {
    icon: <FaChargingStation className="text-2xl text-purple-500" />,
    title: "High Voltage Fluctuation",
    description: "Voltage is fluctuating too much",
  },
  {
    icon: <FaBroadcastTower className="text-2xl text-red-600" />,
    title: "Transformer Failure",
    description: "The transformer is not working",
  },
  {
    icon: <FaBroadcastTower className="text-2xl text-yellow-600" />,
    title: "Transformer Oil Leakage",
    description: "Oil is leaking from the transformer",
  },
  {
    icon: <FaTools className="text-2xl text-gray-600" />,
    title: "Electric Pole Damaged",
    description: "The electric pole is broken or tilted",
  },
  {
    icon: <FaExclamationTriangle className="text-2xl text-orange-600" />,
    title: "Loose or Hanging Electric Wires",
    description: "Loose hanging wires posing an accident risk",
  },
  {
    icon: <FaExclamationTriangle className="text-2xl text-red-600" />,
    title: "Open Junction Box",
    description: "The electric junction box is open",
  },
  {
    icon: <FaTools className="text-2xl text-red-700" />,
    title: "Broken Electric Pole",
    description: "The pole is cracked or completely damaged",
  },
  {
    icon: <FaPlug className="text-2xl text-yellow-700" />,
    title: "Power Line Sparking",
    description: "Sparks are coming from the electric wires",
  },
  {
    icon: <FaFileInvoice className="text-2xl text-blue-700" />,
    title: "Meter Not Working",
    description: "The meter is not showing correct readings",
  },
  {
    icon: <FaFileInvoice className="text-2xl text-green-700" />,
    title: "Wrong Electricity Bill",
    description: "The bill amount is incorrect",
  },
  {
    icon: <FaPlusCircle className="text-2xl text-indigo-700" />,
    title: "New Street Light Installation",
    description: "Request for installation of a new street light",
  },
  {
    icon: <FaExclamationTriangle className="text-2xl text-red-800" />,
    title: "Electric Shock Risk",
    description: "There is a risk of electric shock",
  },
  {
    icon: <FaPlug className="text-2xl text-gray-800" />,
    title: "Unauthorized Electricity Connection",
    description: "Electricity connection taken without permission",
  },
  {
    icon: <FaVolumeUp className="text-2xl text-purple-700" />,
    title: "Noise from Transformer",
    description: "Unusual noise is coming from the transformer",
  },
  {
    icon: <FaTools className="text-2xl text-green-800" />,
    title: "Fuse Blown or Line Fault",
    description: "Fuse has blown or there is a line fault",
  },
];

  return (
    <section className="py-16 bg-gray-50">
    <h2 className="text-3xl font-bold text-center mb-14">
          How Can We Help You?
        </h2>

  <div className="max-w-6xl mx-auto px-4">
    <div className="flex flex-wrap -mx-4 ">
      {complaints.slice(0, 9).map((item, index) => (
        <div
          key={index}
          className="w-full md:w-1/3 px-4 mb-6 "
        >
          <div className="flex items-center gap-5 border border-gray-300 bg-white rounded-md p-6 hover:shadow transition">
           <div className="flex items-center justify-center text-11xl border-gray-300">
             {React.cloneElement(item.icon, { style: { fontSize: '33px' } })}
            </div>

            <div className="flex-1">
              <h3 className="text-sm font-semibold text-gray-800">
                {item.title}
              </h3>
              <p className="text-xs text-gray-600">
                {item.description}
              </p>
            </div>

           
          </div>
        </div>
      ))}
    </div>
  </div>
</section>


  );
};

export default ComplaintCategories;

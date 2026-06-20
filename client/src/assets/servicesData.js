import {
  FaLightbulb,
  FaBolt,
  FaChargingStation,
  FaBroadcastTower,
  FaTools,
  FaExclamationTriangle,
  FaPlug,
  FaFileInvoice,
  FaPlusCircle,
} from "react-icons/fa";

export const servicesData = [
  {
    category: "Street Light Services",
    services: [
      {
       image: "/lineman.png",
        title: "Street Light Not Working",
        description:
          "Use this service to report street lights that are completely non-functional. This may include lights that do not turn on at night or remain off for several days. Providing accurate location details helps in quicker resolution. Regular reporting improves public safety.",
      },
      {
       image: "/lineman1.png",
        title: "New Street Light Installation",
        description:
          "Request the installation of a new street light in areas with poor visibility. This service is useful for dark roads, lanes, or public spaces. Proper lighting helps prevent accidents and crime. Requests are reviewed based on feasibility and need.",
      },
    ],
  },
  {
    category: "Power Supply Issues",
    services: [
      {
       image: "/dark.png",
       
        title: "Complete Power Cut",
        description:
          "Report a complete power outage affecting your home or locality. This includes sudden or long-duration power failures. Sharing the time and area of the issue helps authorities respond faster. Restoration is prioritized based on severity.",
      },
      {
     image: "/energy.png",
        title: "Low or High Voltage",
        description:
          "Use this option to report voltage fluctuations in your area. Such issues can damage electrical appliances and disrupt daily activities. Mention the time and impact for better assessment. Timely reporting helps maintain stable power supply.",
      },
    ],
  },
  {
    category: "Safety & Emergency",
    services: [
      {
        image: "/broken-cable.png",
        title: "Loose Electric Wires",
        description:
          "Report hanging or exposed electric wires that pose serious safety risks. These situations can lead to accidents or fatalities if ignored. Immediate attention is required in public areas. Accurate location details ensure quick action.",
      },
      {
        image: "/electric-shock.png",
        title: "Electric Shock Risk",
        description:
          "Use this service for situations involving potential electric shock hazards. This may include open connections or waterlogged electric points. Such issues require urgent handling. Prompt reporting can prevent serious injuries.",
      },
    ],
  },
  {
    category: "Infrastructure Issues",
    services: [
      {
        image: "/power-transformer.png",
        title: "Transformer Failure",
        description:
          "Report transformers that are damaged, sparking, or not functioning properly. Transformer issues often cause power outages in large areas. Early reporting helps avoid extended downtime. Safety precautions are taken during repairs.",
      },
      {
        image : "/electric-pole.png",
        title: "Damaged Electric Pole",
        description:
          "Use this option to report electric poles that are broken, tilted, or unsafe. Such poles can collapse and cause accidents. Mention nearby landmarks for easy identification. Maintenance teams will assess and fix the issue.",
      },
    ],
  },
  {
    category: "Billing & Meter",
    services: [
      {
        image : "/bill.png",
        title: "Wrong Electricity Bill",
        description:
          "Report issues related to incorrect electricity billing amounts. This may include unusually high charges or calculation errors. Attach relevant bill details if required. Complaints are reviewed and corrected after verification.",
      },
      {
        image: "/electric-meter.png" ,
        title: "Meter Not Working",
        description:
          "Use this service if your electricity meter is faulty or not recording usage correctly. Faulty meters can lead to incorrect billing. Mention visible issues or error messages. Inspection and replacement are done if needed.",
      },
    ],
  },
];

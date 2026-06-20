import React from "react";
import { FaClipboardCheck,FaSearch,FaShieldAlt,FaUsers,} from "react-icons/fa";
import  HeaderSection from "../Component/HeaderSection";
import { Link } from "react-router-dom";

const sectionWrapperClass = "max-w-7xl mx-auto px-6 py-14";
const cardClass = "bg-white border rounded-lg border-gray-200 p-6";
const cardTitleClass = "flex items-center gap-2 font-semibold text-lg mb-2";
const cardTextClass = "text-sm text-slate-600 leading-relaxed";
const iconClass = "text-blue-700";

const aboutCards = [
  {
    id: 1,
    icon: <FaClipboardCheck className={iconClass} />,
    title: "Purpose of the Portal",
    description:
      "The objective of this portal is to simplify the process of reporting issues such as power outages, street light failures, damaged infrastructure, and billing-related problems without requiring physical visits to offices.",
  },
  {
    id: 2,
    icon: <FaSearch className={iconClass} />,
    title: "Complaint Tracking",
    description:
      "Citizens can track the status of their registered complaints using a unique reference number. Regular updates are provided until the complaint is resolved.",
  },
  {
    id: 3,
    icon: <FaShieldAlt className={iconClass} />,
    title: "Transparency & Accountability",
    description:
      "The system follows a structured grievance handling mechanism to ensure transparency, accountability, and trust between citizens and the electricity department.",
  },
  {
    id: 4,
    icon: <FaUsers className={iconClass} />,
    title: "Citizen Support",
    description:
      "Support is available through online complaint registration and designated helpdesk services to assist citizens at every stage of the complaint process.",
  },
];

const About = () => {
  return (
    <section className="bg-gray-50 min-h-screen font-sans">
      {/* PAGE HEADER */}
      <HeaderSection heading={"About Electricity System"} content={"Official government portal for electricity-related consumer complaints"}/>

      {/* INTRO */}
      <div className={sectionWrapperClass}>
        <p className="text-center text-slate-700 max-w-4xl mx-auto leading-relaxed">
          The Electric Complaint System is a centralized digital platform
          developed by the electricity department to help citizens report
          electricity-related issues in a transparent and efficient manner.
          The system enables timely communication between consumers and the
          department for effective grievance redressal.
        </p>

        {/* CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-14">
          {aboutCards.map(({ id, icon, title, description }) => (
            <div key={id} className={cardClass}>
              <h3 className={cardTitleClass}>
                {icon}
                {title}
              </h3>
              <p className={cardTextClass}>{description}</p>
            </div>
          ))}
        </div>

        {/* MISSION */}
        <div className="mt-16 text-center border-gray-400 border-t pt-8">
          <p className="max-w-4xl mx-auto text-slate-700 font-medium">
            Our mission is to provide a reliable, efficient, and citizen-centric
            grievance redressal system that improves electricity services and
            ensures public safety.
          </p>

          <Link to="/userAdminLogin">
             <button className="mt-6 bg-blue-800 hover:bg-blue-900 text-white px-8 py-3 text-sm font-semibold">
            Register a Complaint
          </button>
          </Link>
         
        </div>
      </div>
    </section>
  );
};

export default About;

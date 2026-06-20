// components/ContactCards.jsx
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from "react-icons/fa";

const iconBaseClass =
  "text-white p-2 rounded-full text-lg flex items-center justify-center w-9 h-9";

const contactCards = [
  {
    title: "Office Address",
    icon: (
      <span className={`${iconBaseClass} bg-blue-600`}>
        <FaMapMarkerAlt />
      </span>
    ),
    details: (
      <>
        Electricity Department,
        <br />
        Government Office Complex,
        <br />
        New Delhi, India
      </>
    ),
  },
  {
    title: "Helpline",
    icon: (
      <span className={`${iconBaseClass} bg-green-600`}>
        <FaPhoneAlt />
      </span>
    ),
    details: (
      <>
        Toll Free: 1800-123-4567
        <br />
        Phone: +91 98765 43210
      </>
    ),
  },
  {
    title: "Email Support",
    icon: (
      <span className={`${iconBaseClass} bg-purple-600`}>
        <FaEnvelope />
      </span>
    ),
    details: (
      <>
        support@electricity.gov.in
        <br />
        complaints@electricity.gov.in
      </>
    ),
  },
];

const ContactCards = () => {
  return (
    <div className="space-y-6">
      {contactCards.map((card, index) => (
        <div
          key={index}
          className="border border-gray-300 rounded-lg p-6 bg-white space-y-2 "
        >
          {card.icon}
          <h3 className="text-lg font-semibold">{card.title}</h3>
          <p className="text-sm text-gray-800 ">{card.details}</p>
        </div>
      ))}
    </div>
  );
};

export default ContactCards;

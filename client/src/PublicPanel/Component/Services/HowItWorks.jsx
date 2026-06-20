import { FaListAlt, FaEdit, FaSearch, FaCheckCircle } from "react-icons/fa";

const containerClass = "py-10 bg-white";
const wrapperClass = "max-w-7xl mx-auto px-6";
const gridClass = "grid grid-cols-1 md:grid-cols-4 border border-gray-300";

const blueCardClass =
  "bg-indigo-600 text-white flex flex-col justify-center p-8 h-56";
const whiteCardClass =
  "bg-white text-black flex flex-col justify-center p-8 h-56";

const headingClass = "text-lg font-semibold mb-2";
const textClassBlue = "text-sm text-indigo-100";
const textClassWhite = "text-sm text-gray-600";

const cards = [
  {
    title: "Track Status",
    description:
      "Check real time updates of your complaint status from submission to resolution using your reference number.",
    variant: "blue",
  },
  {
    title: "Choose Service",
    description:
      "Select the service category that best matches your problem. This helps route your request to the right department quickly.",
    variant: "white",
  },
  {
    title: "Issue Resolved",
    description:
      "Once resolved, you will receive confirmation and can verify that the service has been completed successfully.",
    variant: "blue",
  },
  {
    title: "Submit Complaint",
    description:
      "Provide complete details about the issue along with location so the team can understand and act without delay.",
    variant: "white",
  },
];

const HowItWorks = () => {
  return (
    <section className={containerClass}>

      <h2 className="text-3xl font-bold text-center mb-8">
          How To Work
        </h2>

      <div className={wrapperClass}>
        <div className={gridClass}>
          {cards.map((card, index) => (
            <div
              key={index}
              className={
                card.variant === "blue" ? blueCardClass : whiteCardClass
              }
            >
              <h3 className={headingClass}>{card.title}</h3>
              <p
                className={
                  card.variant === "blue" ? textClassBlue : textClassWhite
                }
              >
                {card.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;

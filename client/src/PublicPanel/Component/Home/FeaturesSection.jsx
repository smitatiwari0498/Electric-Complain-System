import React from "react";
import {
  FaMobileAlt,
  FaClock,
  FaCheckCircle,
  FaHeadset,
} from "react-icons/fa";

const FeaturesSection = () => {
  const features = [
    {
      icon: <FaMobileAlt className="text-4xl text-blue-500" />,
      title: "Easy Reporting",
      description: "Report issues from anywhere using your mobile or desktop.",
    },
    {
      icon: <FaClock className="text-4xl text-green-500" />,
      title: "Real-Time Updates",
      description: "Track the status of your complaints instantly.",
    },
    {
      icon: <FaCheckCircle className="text-4xl text-yellow-500" />,
      title: "Faster Resolution",
      description: "Local authorities resolve complaints efficiently.",
    },
    {
      icon: <FaHeadset className="text-4xl text-purple-500" />,
      title: "24/7 Support",
      description: "Get assistance anytime with our dedicated support system.",
    },
  ];

  return (
    <section className="pt-15 pb-6 bg-[#f8ebf085]">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center">
          Why Choose Our System
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
          <div className="md:col-span-8 grid gap-8 sm:grid-cols-2">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-white p-3 rounded-xl shadow-sm border border-gray-200 text-center hover:shadow-lg transition"
              >
                <div className="flex justify-center mb-5">
                  {feature.icon}
                </div>

                <h3 className="text-lg font-semibold mb-3">
                  {feature.title}
                </h3>

                <p className="text-sm text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>

          <div className="md:col-span-4 hidden md:flex ">
            <img
              src="bg-3.png"
              alt="Features Illustration"
              className="h-140 w-auto max-w-full object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;

import React from "react";
import { FaRegEdit, FaTools, FaCheckCircle } from "react-icons/fa";

const HowItWorks = () => {
  const steps = [
    {
      id: 1,
      icon: <FaRegEdit className="text-3xl text-blue-600" />,
      title: "Register Complaint",
      description:
        "User easily registers an electrical complaint using mobile or web.",
    },
    {
      id: 2,
      icon: <FaTools className="text-3xl text-yellow-500" />,
      title: "Department Action",
      description:
        "Complaint is forwarded to the concerned electricity department.",
    },
    {
      id: 3,
      icon: <FaCheckCircle className="text-3xl text-green-600" />,
      title: "Problem Resolved",
      description: "Issue gets resolved and user receives status updates.",
    },
  ];

  return (
    <section className="w-full py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* Illustration */}
        <div className="hidden md:flex justify-center">
          <img
            src="/banner4.png"
            alt="How It Works Illustration"
            className="w-full max-w-lg h-auto"
          />
        </div>

        {/* Content */}
        <div>
          <h2 className="text-3xl font-bold mb-4">How It Works</h2>
          <p className="text-gray-600 mb-8">
            Simple and transparent process to resolve your electrical complaints
          </p>

          <div className="space-y-6">
            {steps.map((step) => (
              <div key={step.id} className="flex items-start gap-4">
                <div className="shrink-0">{step.icon}</div>
                <div>
                  <h3 className="text-lg font-semibold">{step.title}</h3>
                  <p className="text-gray-600 text-sm">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;

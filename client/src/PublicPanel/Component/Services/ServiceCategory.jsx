import ServiceCard from "./ServiceCard.jsx";

const ServiceCategory = ({ title, services }) => {
  return (
    <div>
      <h2 className="text-2xl sm:font-extrabold md:font-semibold mb-6">{title}</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 gap-6">
        {services.map((service, index) => (
          <ServiceCard key={index} service={service} />
        ))}
      </div>
    </div>
  );
};

export default ServiceCategory;

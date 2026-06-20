const ServiceCard = ({ service }) => {
  const { image, title, description } = service;

  return (
    <div className="flex flex-col lg:flex-row items-center lg:items-start border border-gray-300 rounded-lg p-5 hover:shadow-md transition">
      <img
        src={image}
        alt={title}
        className="w-32 h-32 md:w-36 md:h-36 lg:w-40 lg:h-40 object-contain"
      />

      <div className="mt-4 lg:mt-0 lg:ps-4 text-center lg:text-left">
        <h3 className="text-lg font-semibold mb-2">{title}</h3>
        <p className="text-gray-600 text-sm">{description}</p>
      </div>
    </div>
  );
};

export default ServiceCard;

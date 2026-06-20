import ServiceCategory from "../Component/Services/ServiceCategory";
import HowItWorks from "../Component/Services/HowItWorks";
import { servicesData } from "../../assets/servicesData";
import HeaderSection from "../Component/HeaderSection";

const Services = () => {
  return (
    <div className="w-full">
       <HeaderSection heading={"Electricity Services"} content={"An official platform for registering electricity-related complaints and service requests."}/>

      <div className="max-w-7xl mx-auto px-6 space-y-12">
        {servicesData.map((category, index) => (
          <ServiceCategory
            key={index}
            title={category.category}
            services={category.services}
          />
        ))}
      </div>

      <HowItWorks />
    </div>
  );
};

export default Services;

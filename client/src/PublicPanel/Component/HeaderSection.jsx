import React from "react";

 const HeaderSection = ({heading,content}) => {
  return (
  <div
    style={{ backgroundImage: "url('/bg-about.png')" }}
    className="h-52 bg-contain bg-center flex items-center sm:bg-no-repeat md:bg-repeat"
  >
    <div className="max-w-7xl mx-auto px-6 text-center">
      <h1 className="text-3xl font-bold uppercase text-blue-950">
        {heading}
      </h1>

      <p className="mt-2 text-sm font-medium text-blue-950 max-w-2xl mx-auto">
        {content}
      </p>
    </div>
  </div>
);

};

export default HeaderSection;

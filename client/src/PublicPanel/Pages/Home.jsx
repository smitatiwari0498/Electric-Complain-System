import React from "react";
import { NavLink } from "react-router-dom";
import HeroSecion from "../Component/Home/HeroSecion";
import FeaturesSection from "../Component/Home/FeaturesSection";
import HomeWelcomeSection from "../Component/Home/HomeWelcomeSection";
import HowItWorks from "../Component/Home/HowItWorks";
import ComplaintCategories from "../Component/Home/ComplaintCategories";
const Home = () => {
  return (
    <div className="">
      <HeroSecion />
      
      <HowItWorks />
      <HomeWelcomeSection />
      <ComplaintCategories />
      <FeaturesSection />
    </div>
  );
};

export default Home;

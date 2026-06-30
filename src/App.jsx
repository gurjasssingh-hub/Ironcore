import React from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Herosection from "./components/Herosection";
import ProgramsSection from "./components/Programs";
import Stats from "./components/Stats";
import TrainersSection from "./components/TrainersSection";
import PricingSection from "./components/PricingSection";
import TransformationStories from "./components/TransformationStories";
import FacilitiesSection from "./components/FacilitiesSection";
import FAQ from "./components/FAQ";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

import Signup from "./Signup";

const Home = () => (
  <>
    <Navbar />
    <Herosection />
    <ProgramsSection />
    <Stats />
    <TrainersSection />
    <PricingSection />
    <TransformationStories />
    <FacilitiesSection />
    <FAQ />
    <Contact />
    <Footer />
  </>
);

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/Signup" element={<Signup />} />
    </Routes>
  );
};

export default App;
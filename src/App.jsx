import React from "react";
import HeroSection from "./assets/HeroSection";
import RolesSection from "./assets/RolesSection";
import KeyFeatures from "./assets/KeyFeatues";
import VisionSection from "./assets/VisionSection";
import TestimonialsSection from "./assets/TestimonialsSection";
import Footer from "./assets/Footer";
import Header from "./assets/Header";
import "./App.css"

function App() {
  return (
    <>
  <div className="fontsty">
  <Header></Header>
  <HeroSection></HeroSection>
  <RolesSection></RolesSection>
  <VisionSection></VisionSection>
  <KeyFeatures></KeyFeatures>
  <TestimonialsSection></TestimonialsSection>
  <Footer></Footer>

</div>
    </>
  );
}

export default App;
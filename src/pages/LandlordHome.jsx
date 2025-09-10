import HeroSection from "../components/HeroSection";
import SetupProcessHome from "../components/SetupProcessHome";
import Features from "../components/Features";
import PropertyTypes from "../components/PropertyTypes";
import Statistics from "../components/Statistics";
import CTAhome from "../components/CTAhome";
// import Header from "../components/Header";

function LandlordHome() {
  return (
    <div className="min-h-screen">
      {/* <Header /> */}
      <HeroSection />
      <SetupProcessHome />
      <PropertyTypes />
      <Statistics />
      <Features />
      <CTAhome />
    </div>
  );
}

export default LandlordHome;

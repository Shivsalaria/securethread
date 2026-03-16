import { useState } from "react";
import Navbar from "./Navbar";
import HeroSection from "./HeroSection";
import StatsSection from "./StatsSection";
import ProblemSection from "./ProblemSection";
import SolutionSection from "./SolutionSection";
import RedTeaming from "./RedTeaming";
import PlatformSection from "./PlatformSection";
import FeaturesSection from "./FeaturesSection";
import EnterpriseSection from "./EnterpriseSection";
import HowItWorksSection from "./HowItWorksSection";
import UseCasesSection from "./UseCasesSection";
import PricingSection from "./PricingSection";
import WhyRedTeam from "./whyredteam";
import Footer from "./Footer";
import "./home.css";

export default function HomePage() {
  const [demoOpen, setDemoOpen] = useState(false);

  return (
    <main className="relative">
      <Navbar demoOpen={demoOpen} setDemoOpen={setDemoOpen} />
      <HeroSection />
      <StatsSection />
      <RedTeaming />
      <ProblemSection />
      <SolutionSection />
      <WhyRedTeam />
      <FeaturesSection />
      <PlatformSection />
      <EnterpriseSection onDemoOpen={() => setDemoOpen(true)} />
      <HowItWorksSection onDemoOpen={() => setDemoOpen(true)} />
      <UseCasesSection />
      <PricingSection onDemoOpen={() => setDemoOpen(true)} />
      <Footer />
    </main>
  );
}

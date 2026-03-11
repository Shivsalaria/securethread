import Navbar from "./Navbar";
import HeroSection from "./HeroSection";
import StatsSection from "./StatsSection";
import ProblemSection from "./ProblemSection";
import SolutionSection from "./SolutionSection";
import PlatformSection from "./PlatformSection";
import FeaturesSection from "./FeaturesSection";
import EnterpriseSection from "./EnterpriseSection";
import HowItWorksSection from "./HowItWorksSection";
import UseCasesSection from "./UseCasesSection";
import PricingSection from "./PricingSection";
import Footer from "./Footer";
import "./home.css";

export default function HomePage() {
  return (
    <main className="relative">
      <Navbar />
      <HeroSection />
      <StatsSection />
      <ProblemSection />
      <SolutionSection />
      <PlatformSection />
      <FeaturesSection />
      <EnterpriseSection />
      <HowItWorksSection />
      <UseCasesSection />
      <PricingSection />
      <Footer />
    </main>
  );
}

import ContactBanner from "../components/sections/ContactBanner.jsx";
import FeaturedProjectsSection from "../components/sections/FeaturedProjectsSection.jsx";
import HeroSection from "../components/sections/HeroSection.jsx";
import ProcessSection from "../components/sections/ProcessSection.jsx";
import ServicesSection from "../components/sections/ServicesSection.jsx";
import SkillsTicker from "../components/sections/SkillsTicker.jsx";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <SkillsTicker />
      <ServicesSection />
      <FeaturedProjectsSection />
      <ProcessSection />
      <ContactBanner />
    </>
  );
}

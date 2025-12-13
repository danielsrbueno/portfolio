import AboutSection from "@/components/home/about-section";
import HeroSection from "@/components/home/hero-section";
import TechsSection from "@/components/home/techs-section";

export default function Home() {
  return (
    <div className="h-full w-full">
      <HeroSection />
      <AboutSection />
      <TechsSection />
    </div>
  );
}

import AboutSection from "@/components/home/about-section";
import HeroSection from "@/components/home/hero-section";
import ProjectsSection from "@/components/home/projects-section";
import TechsSection from "@/components/home/techs-section";
import Footer from "@/components/shared/footer";
import InviteCard from "@/components/shared/invite-card";

export default function Home() {
  return (
    <div className="h-full w-full">
      <HeroSection />
      <AboutSection />
      <TechsSection />
      <ProjectsSection />
      <InviteCard className="my-20"/>
      <Footer />
    </div>
  );
}

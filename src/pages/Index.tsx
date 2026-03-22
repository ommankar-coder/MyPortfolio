import Navbar from "@/components/Navbar";
import MediaSection from "@/components/MediaSection";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import EducationSection from "@/components/EducationSection";
import SkillsSection from "@/components/SkillsSection";
import HackathonsSection from "@/components/HackathonsSection";
import ProjectsSection from "@/components/ProjectsSection";
import AchievementsSection from "@/components/AchievementsSection";
import ContactSection from "@/components/ContactSection";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <EducationSection />
      <SkillsSection />
      <HackathonsSection />
      <ProjectsSection />
      <AchievementsSection />

      <MediaSection />   {/* 👈 Media section Achievements के बाद */}

      <ContactSection />
    </div>
  );
};

export default Index;
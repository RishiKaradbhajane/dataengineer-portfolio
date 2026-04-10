import { Layout } from "@/components/Layout";
import { AboutSection } from "@/pages/AboutSection";
import { ContactSection } from "@/pages/ContactSection";
import { EducationSection } from "@/pages/EducationSection";
import { ExperienceSection } from "@/pages/ExperienceSection";
import { HeroSection } from "@/pages/HeroSection";
import { ProjectsSection } from "@/pages/ProjectsSection";
import { SkillsSection } from "@/pages/SkillsSection";

export default function App() {
  return (
    <Layout>
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ExperienceSection />
      <ProjectsSection />
      <EducationSection />
      <ContactSection />
    </Layout>
  );
}

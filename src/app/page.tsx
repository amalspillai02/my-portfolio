import { Navbar } from "@/components/Navbar";
import { PipelineRail } from "@/components/PipelineRail";
import { Hero } from "@/components/Hero";
import { InteractiveShell } from "@/components/InteractiveShell";
import { AboutSection } from "@/components/AboutSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { ToolkitSection } from "@/components/ToolkitSection";
import { ContactSection } from "@/components/ContactSection";
import { TmuxStatusBar } from "@/components/TmuxStatusBar";

export default function HomePage() {
  return (
    <div className="min-h-screen overflow-x-clip bg-[var(--bg-canvas)] pb-8 font-mono text-[var(--text-primary)]">
      <Navbar />
      <PipelineRail />
      <main>
        <Hero />
        <InteractiveShell />
        <AboutSection />
        <ExperienceSection />
        <ProjectsSection />
        <ToolkitSection />
      </main>
      <ContactSection />
      <TmuxStatusBar />
    </div>
  );
}

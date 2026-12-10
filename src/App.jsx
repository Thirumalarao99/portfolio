import AboutSection from "./components/simple/AboutSection";
import ContactSection from "./components/simple/ContactSection";
import Footer from "./components/simple/Footer";
import HeroSection from "./components/simple/HeroSection";
import JourneySection from "./components/simple/JourneySection";
import Navbar from "./components/simple/Navbar";
import ProjectsSection from "./components/simple/ProjectsSection";
import ServicesSection from "./components/simple/ServicesSection";
import SkillsSection from "./components/simple/SkillsSection";

function App() {
  return (
    <div className="min-h-screen overflow-clip">
      <a
        className="fixed left-[10px] top-[10px] z-[100] -translate-y-[160%] bg-portfolio-ink px-[14px] py-[9px] text-white focus:translate-y-0"
        href="#main-content"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main-content">
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <JourneySection />
        <ServicesSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;

import "./App.css";
import { MotionConfig } from "framer-motion";
import About from "./components/About";
import Contact from "./components/Contact.jsx";
import Experience from "./components/Experience.jsx";
import Footer from "./components/Footer.jsx";
import HeroSection from "./components/HeroSection";
import Navbar from "./components/Navbar";
import Projects from "./components/Projects.jsx";
import Resume from "./components/Resume.jsx";
import Services from "./components/Services.jsx";
import Skill from "./components/Skill.jsx";

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Navbar />
      <main id="main-content">
        <HeroSection />
        <About />
        <Skill />
        <Projects />
        <Experience />
        <Services />
        <Resume />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  );
}

export default App;

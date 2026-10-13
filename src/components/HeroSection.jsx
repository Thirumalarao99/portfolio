import { motion } from "framer-motion";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import { FaGithub, FaInstagram } from "react-icons/fa";
import { lazy, Suspense } from "react";
import PortraitImage from "../assets/images/Hero.jpeg";

const HeroScene = lazy(() => import("./HeroScene"));

const HeroSection = () => (
  <section className="hero-section" id="home">
    <div className="hero-atmosphere" aria-hidden="true" />
    <div className="hero-layout section-wrap">
      <motion.div
        className="hero-copy"
        initial={{ opacity: 0, y: 22 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.72, ease: [0.2, 0.75, 0.25, 1] }}
      >
        <div className="availability-badge"><span /> AVAILABLE FOR OPPORTUNITIES</div>
        <p className="hero-intro">HI, I’M <span>UPPALA</span></p>
        <h1>Thirumala<span>rao</span><i>.</i></h1>
        <p className="hero-title">
          Frontend developer<br />
          <span>&amp; creative problem solver.</span>
        </p>
        <p className="hero-description">
          I build thoughtful digital experiences with React and modern web
          technologies—turning ideas into fast, responsive interfaces people
          enjoy using.
        </p>
        <div className="hero-actions">
          <a className="button button-primary" href="#projects">Explore my work <ArrowRight size={16} /></a>
          <a className="button button-glass" href="#contact">Let’s connect <ArrowUpRight size={15} /></a>
          <a className="hero-resume-link" href="/Thiru-resume.pdf" target="_blank" rel="noopener noreferrer"><ArrowDown size={14} /> Resume</a>
        </div>
        <div className="hero-socials" aria-label="Social profiles">
          <span>ELSEWHERE</span>
          <a href="https://github.com/Thirumalarao99" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><FaGithub /></a>
          <a href="https://instagram.com/thiru.goud30" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><FaInstagram /></a>
        </div>
      </motion.div>

      <motion.div
        className="hero-visual"
        initial={{ opacity: 0, scale: 0.91, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.12, ease: [0.2, 0.75, 0.25, 1] }}
      >
        <div className="hero-visual-glow" />
        <div className="hero-ring hero-ring-one" />
        <div className="hero-ring hero-ring-two" />
        <div className="hero-scene-frame">
          <Suspense fallback={<div className="scene-fallback" aria-hidden="true" />}>
            <HeroScene />
          </Suspense>
        </div>
        <div className="hero-portrait-card">
          <img
            className="hero-portrait-image"
            src={PortraitImage}
            alt="Portrait of Thirumalarao"
            loading="eager"
          />
          {/* <div className="hero-portrait-top">
            <span className="hero-portrait-status"><i /> AVAILABLE</span>
            <span className="hero-portrait-index">01 / DEVELOPER</span>
          </div> */}
          <div className="hero-portrait-caption">
            <span>UPPALA THIRUMALARAO</span>
            <strong>Frontend Developer</strong>
          </div>
          <span className="hero-portrait-shine" aria-hidden="true" />
        </div>
      </motion.div>
    </div>
    <a className="hero-scroll" href="#about"><span /> SCROLL TO EXPLORE <ArrowDown size={12} /></a>
  </section>
);

export default HeroSection;

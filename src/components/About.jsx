import { motion } from "framer-motion";
import { ArrowUpRight, Code2, GraduationCap, MapPin, Sparkles } from "lucide-react";
import AboutImage from "../assets/images/Hero.jpeg";

const highlights = [
  { icon: <Code2 />, title: "Build with purpose", text: "Useful, responsive interfaces come first." },
  { icon: <Sparkles />, title: "Mind the details", text: "Small interaction details make a difference." },
  { icon: <GraduationCap />, title: "Keep learning", text: "Improve through curiosity and hands-on work." },
];

const About = () => (
  <section className="about-section section-pad" id="about">
    <div className="section-wrap">
      <motion.div
        className="section-heading"
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.5 }}
      >
        <span className="section-kicker"><i /> A LITTLE ABOUT ME</span>
        <h2>Thoughtful by nature.<br /><span>Curious by design.</span></h2>
      </motion.div>

      <div className="about-grid">
        <motion.div
          className="about-portrait"
          initial={{ opacity: 0, x: -22 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.58 }}
        >
          <div className="about-photo-mat">
            <img src={AboutImage} alt="Portrait of Thirumalarao" loading="lazy" />
          </div>
          <div className="about-photo-label"><span>UPPALA THIRUMALARAO</span><span>✳</span></div>
          <span className="about-photo-index">01 / ABOUT</span>
        </motion.div>

        <motion.div
          className="about-copy"
          initial={{ opacity: 0, x: 22 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.58 }}
        >
          <span className="about-overline">FRONTEND DEVELOPER · ANDHRA PRADESH</span>
          <h3>I like making the complex feel simple.</h3>
          <p>
            I’m Uppala Thirumalarao, a frontend developer focused on building
            modern, responsive web applications with React, JavaScript, HTML,
            CSS, and Tailwind CSS.
          </p>
          <p>
            I enjoy transforming ideas into interfaces that are clear, useful,
            and enjoyable to use. I care about the details, the way things feel,
            and writing code that stays easy to work with.
          </p>
          <div className="about-facts">
            <div><MapPin /><span><small>LOCATION</small>Andhra Pradesh, India</span></div>
            <div><GraduationCap /><span><small>EDUCATION</small>B.Com (Computers), 2023</span></div>
          </div>
          <a className="text-link" href="mailto:uppalathirumala8977@gmail.com">Say hello <ArrowUpRight size={15} /></a>
        </motion.div>
      </div>

      <div className="about-highlights">
        {highlights.map((highlight, index) => (
          <motion.article
            className="highlight-card"
            key={highlight.title}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.4, delay: index * 0.07 }}
          >
            <span className="highlight-icon">{highlight.icon}</span>
            <div><h4>{highlight.title}</h4><p>{highlight.text}</p></div>
          </motion.article>
        ))}
      </div>
    </div>
  </section>
);

export default About;

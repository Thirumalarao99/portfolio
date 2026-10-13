import { motion } from "framer-motion";
import { ArrowUpRight, GraduationCap, Sparkles } from "lucide-react";

const Experience = () => (
  <section className="experience-section section-pad" id="experience">
    <div className="section-wrap">
      <div className="section-heading experience-heading">
        <span className="section-kicker"><i /> THE PATH SO FAR</span>
        <h2>Learning by<br /><span>building.</span></h2>
        <p>Education and practical work that shape how I approach the web.</p>
      </div>

      <div className="timeline">
        <motion.article
          className="timeline-item"
          initial={{ opacity: 0, x: -18 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5 }}
        >
          <span className="timeline-marker"><GraduationCap size={17} /></span>
          <div className="timeline-card">
            <div className="timeline-topline"><span>EDUCATION</span><time>2023</time></div>
            <h3>Bachelor of Commerce (Computers)</h3>
            <p>Vikrama Simhapuri University</p>
            <span className="timeline-note">A foundation in computing, problem solving, and continuous learning.</span>
          </div>
        </motion.article>

        <motion.article
          className="timeline-item"
          initial={{ opacity: 0, x: -18 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5, delay: 0.08 }}
        >
          <span className="timeline-marker"><Sparkles size={16} /></span>
          <div className="timeline-card">
            <div className="timeline-topline"><span>INDEPENDENT PROJECTS</span><span className="timeline-current">ONGOING</span></div>
            <h3>Turning ideas into interfaces</h3>
            <p>Frontend development · React · JavaScript</p>
            <span className="timeline-note">Hands-on practice building responsive applications and learning through iteration.</span>
            <a className="text-link" href="#projects">Explore selected projects <ArrowUpRight size={14} /></a>
          </div>
        </motion.article>
      </div>
      <p className="experience-footnote">Professional employment history and dates can be added when available.</p>
    </div>
  </section>
);

export default Experience;

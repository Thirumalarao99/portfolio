import { motion } from "framer-motion";
import { Code2, GitBranch, Layers3, Server } from "lucide-react";
import {
  FaCss3Alt,
  FaGitAlt,
  FaGithub,
  FaHtml5,
  FaJs,
  FaNodeJs,
  FaReact,
} from "react-icons/fa";
import { SiTailwindcss } from "react-icons/si";

const categories = [
  {
    title: "Frontend",
    description: "Interfaces, styling & interaction",
    icon: <Layers3 />,
    skills: [
      { name: "HTML5", icon: <FaHtml5 />, tone: "orange" },
      { name: "CSS3", icon: <FaCss3Alt />, tone: "blue" },
      { name: "JavaScript", icon: <FaJs />, tone: "yellow" },
      { name: "React", icon: <FaReact />, tone: "cyan" },
      { name: "Tailwind CSS", icon: <SiTailwindcss />, tone: "sky" },
    ],
  },
  {
    title: "Backend",
    description: "Server-side fundamentals",
    icon: <Server />,
    skills: [{ name: "Node.js", icon: <FaNodeJs />, tone: "green" }],
  },
  {
    title: "API integration",
    description: "Connecting interfaces to REST APIs",
    icon: <Code2 />,
    skills: [{ name: "REST APIs", icon: <Code2 />, tone: "violet" }],
  },
  {
    title: "Tools",
    description: "Version control & collaboration",
    icon: <GitBranch />,
    skills: [
      { name: "Git", icon: <FaGitAlt />, tone: "orange" },
      { name: "GitHub", icon: <FaGithub />, tone: "white" },
    ],
  },
];

const Skill = () => (
  <section className="skills-section section-pad" id="skills">
    <div className="section-wrap">
      <div className="skills-heading-row">
        <div className="section-heading">
          <span className="section-kicker"><i /> MY EVERYDAY TOOLKIT</span>
          <h2>Tools I use<br /><span>to make things.</span></h2>
        </div>
        <p className="skills-intro">
          A focused toolkit for shaping responsive interfaces, building with
          React, and connecting real data to useful experiences.
        </p>
      </div>

      <div className="skills-category-grid">
        {categories.map((category, index) => (
          <motion.article
            className="skill-category-card"
            key={category.title}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: index * 0.08 }}
          >
            <div className="skill-category-heading">
              <span>{category.icon}</span>
              <div><h3>{category.title}</h3><p>{category.description}</p></div>
            </div>
            <div className="skill-chip-grid">
              {category.skills.map((skill) => (
                <motion.div
                  className="skill-chip"
                  key={skill.name}
                  whileHover={{ y: -3, rotateX: 5, rotateY: -5 }}
                  transition={{ type: "spring", stiffness: 330, damping: 18 }}
                >
                  <span className={`skill-chip-icon tone-${skill.tone}`}>{skill.icon}</span>
                  <span>{skill.name}</span>
                </motion.div>
              ))}
            </div>
          </motion.article>
        ))}
      </div>
      <div className="skills-footnote"><span /> LEARNING NEVER STOPS</div>
    </div>
  </section>
);

export default Skill;

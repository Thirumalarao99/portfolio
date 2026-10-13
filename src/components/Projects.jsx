import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, BarChart3, Heart, LayoutDashboard, Waypoints } from "lucide-react";
import { FaGithub } from "react-icons/fa";

const projects = [
  {
    number: "01",
    title: "InnovatePERT",
    kind: "PROJECT PLANNING",
    icon: <Waypoints />,
    description:
      "Project planning and scheduling with PERT methodology, including expected duration, variance, completion probability, risk analysis, and cost crashing.",
    details: ["Expected duration", "Risk analysis", "Cost crashing"],
    art: "pert-art",
    visual: "PERT PLANNING",
  },
  {
    number: "02",
    title: "Indu Ayush",
    kind: "FAMILY PLATFORM",
    icon: <Heart />,
    description:
      "A family-focused digital platform. Project screenshots and verified feature details can be added when supplied.",
    details: ["Family-focused", "Digital platform"],
    art: "indu-art",
    visual: "INDU AYUSH",
  },
  {
    number: "03",
    title: "Student Management System",
    kind: "WEB APPLICATION",
    icon: <LayoutDashboard />,
    description:
      "A React CRUD application for managing student records with a responsive user interface and REST API integration.",
    details: ["React", "JavaScript", "REST API"],
    art: "student-art",
    visual: "STUDENT RECORDS",
  },
];

const Projects = () => (
  <section className="projects-section section-pad" id="projects">
    <div className="section-wrap">
      <div className="projects-heading-row">
        <div className="section-heading">
          <span className="section-kicker"><i /> SELECTED WORK</span>
          <h2>Good ideas,<br /><span>made real.</span></h2>
        </div>
        <a className="button button-outline" href="https://github.com/Thirumalarao99" target="_blank" rel="noopener noreferrer">
          <FaGithub /> Visit GitHub <ArrowUpRight size={14} />
        </a>
      </div>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <motion.article
            className={`project-card${index === 0 ? " project-card-featured" : ""}`}
            key={project.number}
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.16 }}
            transition={{ duration: 0.48, delay: index * 0.08 }}
          >
            <div className={`project-art ${project.art}`}>
              <div className="project-art-toolbar"><span>PROJECT / {project.number}</span><span>✳</span></div>
              <div className="project-art-screen">
                <div className="mock-sidebar">
                  <span className="mock-logo">{project.icon}</span>
                  <i /><i /><i /><i />
                </div>
                <div className="mock-workspace">
                  <div className="mock-topline"><span>{project.visual}</span><i /><i /></div>
                  {index === 0 ? (
                    <>
                      <h4>Project overview</h4>
                      <div className="mock-metrics">
                        <div><small>EXPECTED DURATION</small><b>PERT</b></div>
                        <div><small>RISK REVIEW</small><b><BarChart3 /></b></div>
                        <div><small>PROJECT PLAN</small><b>01—03</b></div>
                      </div>
                      <div className="mock-chart"><span /><span /><span /><span /><span /><span /><span /><span /></div>
                      <div className="mock-chart-labels"><i /><i /><i /><i /></div>
                    </>
                  ) : index === 1 ? (
                    <>
                      <h4>A place for family</h4>
                      <div className="mock-family-art"><span>i</span><span>a</span><span>✳</span></div>
                      <div className="mock-message-lines"><i /><i /><i /></div>
                    </>
                  ) : (
                    <>
                      <h4>Student records</h4>
                      <div className="mock-table-head"><i /><i /><i /></div>
                      {[0, 1, 2, 3].map((row) => <div className="mock-table-row" key={row}><span /><i /><i /></div>)}
                    </>
                  )}
                </div>
              </div>
              <span className="project-art-orb" />
              <span className="project-art-caption">ILLUSTRATIVE PREVIEW · SCREENSHOT NOT PROVIDED</span>
            </div>

            <div className="project-details">
              <div className="project-title-row">
                <div>
                  <span className="project-category">{project.kind}</span>
                  <h3>{project.title}</h3>
                </div>
                <span className="project-index">{project.number}</span>
              </div>
              <p>{project.description}</p>
              <div className="project-tags">
                {project.details.map((tag) => <span key={tag}>{tag}</span>)}
              </div>
              <div className="project-actions">
                <a href={`mailto:uppalathirumala8977@gmail.com?subject=${encodeURIComponent(`Ask about ${project.title}`)}`}>
                  Ask about this project <ArrowRight size={14} />
                </a>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
      <p className="project-assets-note">Individual project links and screenshots can be added when available.</p>
    </div>
  </section>
);

export default Projects;

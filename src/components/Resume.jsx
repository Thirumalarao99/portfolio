import { ArrowDownToLine, ArrowUpRight, BookOpen, Code2 } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import ProfileImage from "../assets/images/Hero.jpeg";

const skillGroups = [
  { title: "Frontend", skills: ["HTML5", "CSS3", "JavaScript", "React", "Tailwind CSS"] },
  { title: "Backend & APIs", skills: ["Node.js", "REST API integration"] },
  { title: "Tools", skills: ["Git", "GitHub"] },
];

const Resume = () => (
  <section className="resume-section section-pad" id="resume">
    <div className="section-wrap">
      <div className="resume-heading">
        <div className="section-heading">
          <span className="section-kicker"><i /> THE QUICK OVERVIEW</span>
          <h2>Experience, education<br /><span>&amp; what I’m learning.</span></h2>
        </div>
        <a className="button button-outline" href="/Thiru-resume.pdf" target="_blank" rel="noopener noreferrer">
          <ArrowDownToLine size={15} /> Open my resume <ArrowUpRight size={14} />
        </a>
      </div>

      <div className="resume-layout">
        <aside className="resume-profile">
          <div className="resume-profile-top">
            <img src={ProfileImage} alt="" loading="lazy" />
            <div><span className="resume-status"><i /> AVAILABLE</span><h3>Uppala<br />Thirumalarao</h3><p>Frontend Developer</p></div>
          </div>
          <a className="resume-github" href="https://github.com/Thirumalarao99" target="_blank" rel="noopener noreferrer">
            <FaGithub /> GitHub profile <ArrowUpRight size={14} />
          </a>
          <div className="resume-contact"><span>EMAIL</span><a href="mailto:uppalathirumala8977@gmail.com">uppalathirumala8977@gmail.com</a></div>
        </aside>

        <div className="resume-content">
          <article className="resume-block">
            <div className="resume-block-heading"><span><BookOpen size={17} /></span><div><small>EDUCATION</small><h3>Learning foundations</h3></div></div>
            <div className="resume-timeline">
              <span className="timeline-dot" />
              <div><h4>Bachelor of Commerce (Computers)</h4><p>Vikrama Simhapuri University</p><time>Graduated 2023</time></div>
            </div>
          </article>

          <article className="resume-block">
            <div className="resume-block-heading"><span><Code2 size={17} /></span><div><small>TECHNOLOGIES</small><h3>Tools I work with</h3></div></div>
            <div className="resume-skill-groups">
              {skillGroups.map((group) => (
                <div className="resume-skill-group" key={group.title}>
                  <span>{group.title}</span>
                  <div>{group.skills.map((skill) => <b key={skill}>{skill}</b>)}</div>
                </div>
              ))}
            </div>
          </article>

          <p className="resume-note">Professional roles and certifications have not been supplied; this section can be updated as they become available.</p>
        </div>
      </div>
    </div>
  </section>
);

export default Resume;

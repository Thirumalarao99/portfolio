/* eslint react/prop-types: off */
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  BarChart3,
  ExternalLink,
  Heart,
  LayoutDashboard,
  Mail,
  Monitor,
  Power,
  Waypoints,
} from "lucide-react";
import { useState } from "react";
import { FaGithub } from "react-icons/fa";
import { profile, projects } from "../../data/portfolioData";

function ProjectScreenshot({ project }) {
  if (project.previewTheme === "pert") {
    return (
      <div className="relative min-h-[225px] w-full overflow-hidden rounded-2xl border border-[#DCECF5] bg-gradient-to-br from-[#FFFFFF] via-[#F4FAFF] to-[#EAF6FF] p-3.5 shadow-card sm:h-72 sm:p-5">
        <div className="flex items-center justify-between gap-2 border-b border-[#DCECF5] pb-2.5 sm:pb-3">
          <div className="flex min-w-0 items-center gap-2 text-xs font-bold text-[#147DA5]">
            <Waypoints size={15} className="shrink-0 text-[#32BDE0]" />
            <span className="truncate">InnovatePERT Dashboard</span>
          </div>
          <span className="shrink-0 rounded-full bg-[#EAF6FF] px-2.5 py-0.5 text-[9px] font-bold text-[#147DA5] sm:text-[10px]">
            PERT PLANNING
          </span>
        </div>

        <div className="mt-3 grid grid-cols-3 gap-1.5 sm:mt-4 sm:gap-2.5">
          {project.metrics.map((m) => (
            <div
              key={m.label}
              className="rounded-xl border border-[#DCECF5] bg-white p-2 shadow-sm sm:p-2.5"
            >
              <p className="truncate text-[9px] font-semibold uppercase text-[#647B8B] sm:text-[10px]">
                {m.label}
              </p>
              <p className="mt-0.5 truncate text-[11px] font-bold text-[#172B3A] sm:mt-1 sm:text-xs">
                {m.value}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-3 flex h-20 items-end gap-1.5 rounded-xl border border-[#DCECF5] bg-white p-2.5 sm:mt-4 sm:h-24 sm:gap-2 sm:p-3.5">
          {[42, 68, 55, 86, 62, 94, 72, 82].map((height, idx) => (
            <div
              key={idx}
              className={`flex-1 rounded-t-md ${
                idx % 2 === 0 ? "bg-[#32BDE0]" : "bg-[#CDEEFF]"
              }`}
              style={{ height: `${height}%` }}
            />
          ))}
        </div>

        <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-[10px] font-medium text-[#647B8B] sm:text-[11px]">
          <span>Duration · Risk · Cost Crashing</span>
          <span className="inline-flex items-center gap-1 font-semibold text-[#147DA5]">
            <BarChart3 size={12} className="text-[#32BDE0]" /> UI Preview
          </span>
        </div>
      </div>
    );
  }

  if (project.previewTheme === "indu") {
    return (
      <div className="relative min-h-[225px] w-full overflow-hidden rounded-2xl border border-[#DCECF5] bg-gradient-to-br from-[#FFFFFF] via-[#F4FAFF] to-[#EAF6FF] p-3.5 shadow-card sm:h-72 sm:p-5">
        <div className="flex items-center justify-between gap-2 border-b border-[#DCECF5] pb-2.5 sm:pb-3">
          <div className="flex min-w-0 items-center gap-2 text-xs font-bold text-[#147DA5]">
            <Heart size={15} className="shrink-0 text-[#32BDE0]" />
            <span className="truncate">Indu Ayush</span>
          </div>
          <span className="shrink-0 rounded-full bg-[#EAF6FF] px-2.5 py-0.5 text-[9px] font-bold text-[#147DA5] sm:text-[10px]">
            FAMILY PLATFORM
          </span>
        </div>

        <div className="mt-3.5 grid grid-cols-1 gap-2.5 sm:mt-5 sm:grid-cols-2 sm:gap-3">
          <div className="rounded-2xl border border-[#CDEEFF] bg-[#EAF6FF] p-3.5 sm:p-4">
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#32BDE0]">
              WELCOME SPACE
            </p>
            <p className="mt-1 text-sm font-bold text-[#172B3A] sm:mt-1.5 sm:text-base">
              A place for family
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#647B8B]">
              Clean responsive cards and approachable user flows.
            </p>
          </div>
          <div className="space-y-2">
            {project.metrics.map((m) => (
              <div
                key={m.label}
                className="flex items-center justify-between gap-2 rounded-xl border border-[#DCECF5] bg-white px-3 py-2 text-xs shadow-sm sm:px-3.5 sm:py-2.5"
              >
                <span className="text-[#647B8B]">{m.label}</span>
                <span className="font-bold text-[#172B3A]">{m.value}</span>
              </div>
            ))}
          </div>
        </div>
        <p className="mt-3 text-[10px] font-medium text-[#647B8B] sm:mt-4 sm:text-[11px]">
          UI Preview · Family-Focused Digital Platform
        </p>
      </div>
    );
  }

  return (
    <div className="relative min-h-[225px] w-full overflow-hidden rounded-2xl border border-[#DCECF5] bg-gradient-to-br from-[#FFFFFF] via-[#F4FAFF] to-[#EAF6FF] p-3.5 shadow-card sm:h-72 sm:p-5">
      <div className="flex items-center justify-between gap-2 border-b border-[#DCECF5] pb-2.5 sm:pb-3">
        <div className="flex min-w-0 items-center gap-2 text-xs font-bold text-[#147DA5]">
          <LayoutDashboard size={15} className="shrink-0 text-[#32BDE0]" />
          <span className="truncate">Student Management System</span>
        </div>
        <span className="shrink-0 rounded-full bg-[#EAF6FF] px-2.5 py-0.5 text-[9px] font-bold text-[#147DA5] sm:text-[10px]">
          REACT CRUD
        </span>
      </div>

      <div className="mt-3.5 overflow-hidden rounded-xl border border-[#DCECF5] bg-white shadow-sm sm:mt-4">
        <div className="grid grid-cols-4 gap-1 border-b border-[#DCECF5] bg-[#F4FAFF] px-2.5 py-2 text-[9px] font-bold uppercase text-[#647B8B] sm:px-3.5 sm:text-[10px]">
          <span>ID</span>
          <span>Student</span>
          <span>Stack</span>
          <span>State</span>
        </div>
        {[
          ["#101", "Student A", "React UI", "Active"],
          ["#102", "Student B", "JavaScript", "Synced"],
          ["#103", "Student C", "REST API", "Updated"],
        ].map((row) => (
          <div
            key={row[0]}
            className="grid grid-cols-4 gap-1 border-b border-[#F4FAFF] px-2.5 py-2 text-[11px] text-[#172B3A] last:border-b-0 sm:px-3.5 sm:py-2.5 sm:text-xs"
          >
            <span className="font-bold text-[#147DA5]">{row[0]}</span>
            <span className="truncate font-medium">{row[1]}</span>
            <span className="truncate text-[#647B8B]">{row[2]}</span>
            <span className="truncate font-semibold text-[#32BDE0]">{row[3]}</span>
          </div>
        ))}
      </div>
      <p className="mt-3 text-[10px] font-medium text-[#647B8B] sm:text-[11px]">
        UI Preview · Create, Read, Update &amp; Delete Student Records
      </p>
    </div>
  );
}

const ProjectsMonitorSection = ({
  monitorOn,
  onToggleMonitor,
  activeProjectIndex,
  onChangeProjectIndex,
}) => {
  const [previewNoteOpen, setPreviewNoteOpen] = useState(false);
  const currentProject = projects[activeProjectIndex] || projects[0];

  return (
    <section id="projects" className="relative bg-white/85 py-16 backdrop-blur-sm sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          className="mb-8 flex flex-col justify-between gap-4 sm:mb-10 sm:flex-row sm:items-end"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.5 }}
        >
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#32BDE0]">
              <Monitor size={14} />
              Monitor Gallery · Projects
            </span>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#172B3A] sm:text-4xl">
              Selected projects on{" "}
              <span className="text-[#147DA5]">the studio display.</span>
            </h2>
          </div>

          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center gap-2 rounded-full border border-[#DCECF5] bg-[#F4FAFF] px-4 py-2 text-xs font-semibold text-[#172B3A] transition hover:border-[#32BDE0] hover:bg-[#EAF6FF] sm:px-5 sm:py-2.5"
          >
            <FaGithub size={15} className="text-[#147DA5]" />
            Visit GitHub (@Thirumalarao99)
            <ArrowUpRight size={14} className="text-[#32BDE0]" />
          </a>
        </motion.div>

        {/* Bright Silver & White Studio Display Frame */}
        <div className="mx-auto max-w-6xl">
          <div className="rounded-3xl border-2 border-[#DCECF5] bg-gradient-to-b from-[#FFFFFF] to-[#EAF6FF] p-2.5 shadow-glass sm:rounded-[30px] sm:p-5">
            {/* Monitor Bezel Top Controls */}
            <div className="mb-3 flex flex-col gap-2.5 px-1 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:px-2">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#647B8B]">
                  <span
                    className={`h-2.5 w-2.5 rounded-full ${
                      monitorOn ? "bg-[#32BDE0]" : "bg-[#94a3b8]"
                    }`}
                  />
                  <span>Studio Display · {monitorOn ? "Active" : "Sleep Mode"}</span>
                </div>

                <button
                  type="button"
                  onClick={onToggleMonitor}
                  title={monitorOn ? "Sleep monitor" : "Wake monitor"}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#DCECF5] bg-white px-3 py-1 text-xs font-semibold text-[#147DA5] transition hover:border-[#32BDE0] hover:bg-[#EAF6FF] sm:hidden"
                >
                  <Power size={12} className="text-[#32BDE0]" />
                  <span>{monitorOn ? "Power" : "Wake"}</span>
                </button>
              </div>

              <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar sm:overflow-visible sm:pb-0">
                {projects.map((p, idx) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => {
                      if (!monitorOn) onToggleMonitor();
                      onChangeProjectIndex(idx);
                      setPreviewNoteOpen(false);
                    }}
                    className={`shrink-0 whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-semibold transition sm:px-3.5 ${
                      idx === activeProjectIndex && monitorOn
                        ? "bg-[#32BDE0] text-white shadow-cyan"
                        : "border border-[#DCECF5] bg-white text-[#647B8B] hover:border-[#32BDE0] hover:text-[#172B3A]"
                    }`}
                  >
                    {p.number}. {p.title}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={onToggleMonitor}
                  title={monitorOn ? "Sleep monitor" : "Wake monitor"}
                  className="hidden shrink-0 items-center gap-1.5 rounded-full border border-[#DCECF5] bg-white px-3 py-1.5 text-xs font-semibold text-[#147DA5] transition hover:border-[#32BDE0] hover:bg-[#EAF6FF] sm:inline-flex"
                >
                  <Power size={13} className="text-[#32BDE0]" />
                  <span>{monitorOn ? "Power" : "Wake"}</span>
                </button>
              </div>
            </div>

            {/* Clean White Monitor Screen */}
            <div className="relative min-h-[340px] overflow-hidden rounded-2xl border border-[#DCECF5] bg-[#F4FAFF] p-3.5 sm:min-h-[380px] sm:p-8">
              <AnimatePresence mode="wait">
                {!monitorOn ? (
                  <motion.div
                    key="sleep"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex min-h-[280px] flex-col items-center justify-center px-2 text-center sm:min-h-[320px]"
                  >
                    <Power size={34} className="text-[#32BDE0]" />
                    <p className="mt-4 text-sm font-bold text-[#172B3A]">
                      Monitor is in Sleep Mode
                    </p>
                    <p className="mt-1 max-w-xs text-xs text-[#647B8B]">
                      Wake the studio display to browse InnovatePERT, Indu Ayush, and Student Management System.
                    </p>
                    <button
                      type="button"
                      onClick={onToggleMonitor}
                      className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#32BDE0] px-6 py-2.5 text-xs font-semibold text-white shadow-cyan transition hover:bg-[#147DA5]"
                    >
                      <Power size={14} />
                      Wake Monitor
                    </button>
                  </motion.div>
                ) : (
                  <motion.div
                    key={currentProject.id}
                    initial={{ opacity: 0, scaleY: 0.94, y: 8 }}
                    animate={{ opacity: 1, scaleY: 1, y: 0 }}
                    exit={{ opacity: 0, scaleY: 0.95, y: -8 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    className="grid grid-cols-1 items-center gap-5 lg:grid-cols-12 lg:gap-7"
                  >
                    {/* Large Prominent Project Screenshot */}
                    <div className="lg:col-span-6">
                      <ProjectScreenshot project={currentProject} />
                    </div>

                    {/* Clean White Project Details Card */}
                    <div className="rounded-2xl border border-[#DCECF5] bg-white p-4 shadow-card sm:p-6 lg:col-span-6">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-bold uppercase tracking-widest text-[#32BDE0] sm:text-xs">
                          {currentProject.category}
                        </span>
                        <span className="text-[11px] font-semibold text-[#647B8B] sm:text-xs">
                          Project {currentProject.number} of 03
                        </span>
                      </div>

                      <h3 className="mt-2 text-xl font-extrabold text-[#172B3A] sm:text-3xl">
                        {currentProject.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#647B8B] sm:mt-3">
                        {currentProject.description}
                      </p>

                      {/* Technologies Used */}
                      <div className="mt-4 sm:mt-5">
                        <p className="mb-2 text-[10px] font-bold uppercase tracking-widest text-[#647B8B] sm:text-[11px]">
                          Technologies Used
                        </p>
                        <div className="flex flex-wrap gap-1.5 sm:gap-2">
                          {currentProject.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-full border border-[#CDEEFF] bg-[#EAF6FF] px-2.5 py-1 text-[11px] font-semibold text-[#147DA5] sm:px-3 sm:text-xs"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Cyan Action Buttons */}
                      <div className="mt-5 flex flex-wrap items-center gap-2.5 sm:mt-6 sm:gap-3">
                        {currentProject.liveUrl ? (
                          <a
                            href={currentProject.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-full bg-[#32BDE0] px-4 py-2 text-xs font-semibold text-white shadow-cyan transition hover:bg-[#147DA5] sm:px-5 sm:py-2.5"
                          >
                            Live Demo
                            <ExternalLink size={14} />
                          </a>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setPreviewNoteOpen((prev) => !prev)}
                            className="inline-flex items-center gap-2 rounded-full bg-[#32BDE0] px-4 py-2 text-xs font-semibold text-white shadow-cyan transition hover:bg-[#147DA5] sm:px-5 sm:py-2.5"
                          >
                            {previewNoteOpen ? "Hide Demo Info" : "Live Demo Info"}
                            <ExternalLink size={14} />
                          </button>
                        )}

                        <a
                          href={currentProject.githubUrl || profile.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-full border border-[#CDEEFF] bg-[#EAF6FF] px-4 py-2 text-xs font-semibold text-[#147DA5] transition hover:bg-[#CDEEFF] sm:px-5 sm:py-2.5"
                        >
                          <FaGithub size={14} />
                          {currentProject.githubUrl ? "GitHub Repo" : "GitHub Profile"}
                        </a>

                        <a
                          href={`mailto:${profile.email}?subject=${encodeURIComponent(
                            `Project Inquiry: ${currentProject.title}`,
                          )}`}
                          className="inline-flex items-center gap-1.5 px-2 py-2 text-xs font-semibold text-[#147DA5] hover:text-[#32BDE0]"
                        >
                          <Mail size={13} />
                          Ask about project
                        </a>
                      </div>

                      {previewNoteOpen && !currentProject.liveUrl && (
                        <div className="mt-4 rounded-xl border border-[#CDEEFF] bg-[#EAF6FF] p-3 text-xs text-[#172B3A]">
                          Public live URL for <strong>{currentProject.title}</strong> is not linked yet. Feel free to email me for a walkthrough or check my GitHub profile.
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Silver Monitor Stand */}
          <div className="mx-auto hidden flex-col items-center sm:flex" aria-hidden="true">
            <div className="h-8 w-24 bg-gradient-to-b from-[#DCECF5] to-[#CDEEFF]" />
            <div className="h-3 w-56 rounded-full border border-[#DCECF5] bg-white shadow-card" />
          </div>
        </div>

        {/* Clean White Project Selector Cards */}
        <div className="mt-6 grid grid-cols-1 gap-3.5 sm:mt-8 sm:gap-4 md:grid-cols-3">
          {projects.map((p, idx) => {
            const active = idx === activeProjectIndex;
            return (
              <motion.button
                key={p.id}
                type="button"
                whileHover={{ y: -4 }}
                onClick={() => {
                  if (!monitorOn) onToggleMonitor();
                  onChangeProjectIndex(idx);
                  setPreviewNoteOpen(false);
                }}
                className={`rounded-2xl border p-4 text-left transition sm:p-5 ${
                  active
                    ? "border-[#32BDE0] bg-[#EAF6FF] shadow-card"
                    : "border-[#DCECF5] bg-white hover:border-[#32BDE0] hover:bg-[#F4FAFF]"
                }`}
              >
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="text-[#32BDE0]">{p.number} · {p.category}</span>
                  {active && <span className="text-[#147DA5]">Active</span>}
                </div>
                <h3 className="mt-1.5 text-base font-bold text-[#172B3A] sm:mt-2 sm:text-lg">{p.title}</h3>
                <p className="mt-1 line-clamp-2 text-xs text-[#647B8B] sm:mt-1.5">
                  {p.description}
                </p>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ProjectsMonitorSection;

/* eslint react/prop-types: off */
import { AnimatePresence, motion } from "framer-motion";
import {
  Download,
  ExternalLink,
  FileText,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import { FaGithub } from "react-icons/fa";
import PortraitImage from "../../assets/images/Hero.jpeg";
import {
  profile,
  projects,
  resumeSnapshot,
  skillCategories,
} from "../../data/portfolioData";

const ResumeModal = ({ isOpen, onClose }) => {
  const [viewMode, setViewMode] = useState("document");

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-end justify-center bg-[#172B3A]/35 p-2 backdrop-blur-md sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Resume Document Viewer"
        >
          <motion.div
            className="flex max-h-[92dvh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-[#DCECF5] bg-[#EAF6FF] shadow-glass"
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 18 }}
            transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Responsive Light Blue Toolbar */}
            <div className="flex flex-col gap-3 border-b border-[#DCECF5] bg-white px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
              <div className="flex items-center justify-between gap-3">
                <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#EAF6FF] text-[#32BDE0]">
                    <FileText size={18} />
                  </span>
                  <div className="min-w-0">
                    <h2 className="truncate text-sm font-bold text-[#172B3A] sm:text-base">
                      Uppala_Thirumalarao_Resume.pdf
                    </h2>
                    <p className="truncate text-[10px] font-semibold text-[#647B8B] sm:text-[11px]">
                      Frontend Developer · React.js Developer
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume viewer"
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#DCECF5] bg-[#F4FAFF] text-[#172B3A] transition hover:border-[#32BDE0] hover:bg-[#EAF6FF] sm:hidden"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 sm:justify-end">
                <div className="inline-flex rounded-full border border-[#DCECF5] bg-[#F4FAFF] p-0.5 text-xs">
                  <button
                    type="button"
                    onClick={() => setViewMode("document")}
                    className={`rounded-full px-3 py-1 font-semibold transition ${
                      viewMode === "document"
                        ? "bg-[#32BDE0] text-white"
                        : "text-[#647B8B] hover:text-[#172B3A]"
                    }`}
                  >
                    Document
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode("pdf")}
                    className={`rounded-full px-3 py-1 font-semibold transition ${
                      viewMode === "pdf"
                        ? "bg-[#32BDE0] text-white"
                        : "text-[#647B8B] hover:text-[#172B3A]"
                    }`}
                  >
                    PDF Preview
                  </button>
                </div>

                <div className="flex items-center gap-1.5">
                  <a
                    href={profile.resumePath}
                    download="Uppala_Thirumalarao_Resume.pdf"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#32BDE0] px-3.5 py-1.5 text-xs font-semibold text-white shadow-cyan transition hover:bg-[#147DA5] sm:px-4"
                  >
                    <Download size={14} />
                    Download PDF
                  </a>

                  <a
                    href={profile.resumePath}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#DCECF5] bg-[#F4FAFF] text-[#147DA5] transition hover:border-[#32BDE0]"
                    title="Open PDF in new tab"
                    aria-label="Open PDF in new tab"
                  >
                    <ExternalLink size={13} />
                  </a>

                  <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close resume viewer"
                    className="hidden h-8 w-8 items-center justify-center rounded-full border border-[#DCECF5] bg-[#F4FAFF] text-[#172B3A] transition hover:border-[#32BDE0] hover:bg-[#EAF6FF] sm:inline-flex"
                  >
                    <X size={16} />
                  </button>
                </div>
              </div>
            </div>

            {/* Light Blue Surrounding Backdrop + Crisp White Document */}
            <div className="flex-1 overflow-y-auto bg-[#F4FAFF] p-3 sm:p-8">
              {viewMode === "pdf" ? (
                <div className="space-y-3">
                  <div className="overflow-hidden rounded-2xl border border-[#DCECF5] bg-white shadow-card">
                    <iframe
                      src={profile.resumePath}
                      title="Uppala Thirumalarao Resume PDF"
                      className="h-[62dvh] w-full sm:h-[68vh]"
                    />
                  </div>
                  <p className="text-center text-xs text-[#647B8B]">
                    If your mobile browser prefers direct download, tap{" "}
                    <a
                      href={profile.resumePath}
                      download="Uppala_Thirumalarao_Resume.pdf"
                      className="font-semibold text-[#147DA5] underline"
                    >
                      Download PDF
                    </a>{" "}
                    or switch to Document View.
                  </p>
                </div>
              ) : (
                <article className="mx-auto max-w-3xl rounded-2xl border border-[#DCECF5] bg-white p-4 text-[#172B3A] shadow-card sm:p-10">
                  <header className="flex flex-col justify-between gap-4 border-b border-[#DCECF5] pb-5 sm:flex-row sm:items-center sm:gap-5 sm:pb-6">
                    <div className="flex items-center gap-3.5 sm:gap-4">
                      <img
                        src={PortraitImage}
                        alt="Uppala Thirumalarao"
                        className="h-14 w-14 shrink-0 rounded-2xl border border-[#DCECF5] object-cover object-top shadow-sm sm:h-16 sm:w-16"
                      />
                      <div>
                        <h3 className="text-xl font-extrabold tracking-tight text-[#172B3A] sm:text-2xl">
                          {profile.fullName}
                        </h3>
                        <p className="text-xs font-bold text-[#147DA5] sm:text-sm">
                          {profile.role}
                        </p>
                      </div>
                    </div>

                    <div className="space-y-1 text-xs text-[#647B8B]">
                      <div className="flex items-center gap-1.5">
                        <Mail size={13} className="shrink-0 text-[#32BDE0]" />
                        <a href={`mailto:${profile.email}`} className="break-all hover:underline">
                          {profile.email}
                        </a>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Phone size={13} className="shrink-0 text-[#32BDE0]" />
                        <a href={`tel:${profile.phone.replace(/\s+/g, "")}`}>
                          {profile.phone}
                        </a>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <MapPin size={13} className="shrink-0 text-[#32BDE0]" />
                        <span>{profile.location}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <FaGithub size={13} className="shrink-0 text-[#172B3A]" />
                        <a
                          href={profile.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:underline"
                        >
                          github.com/Thirumalarao99
                        </a>
                      </div>
                    </div>
                  </header>

                  {/* Career Objective */}
                  <section className="mt-5 sm:mt-6">
                    <h4 className="text-xs font-bold uppercase tracking-widest text-[#32BDE0]">
                      Career Objective
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-[#172B3A]">
                      {resumeSnapshot.objective}
                    </p>
                  </section>

                  {/* Technical Skills */}
                  <section className="mt-5 sm:mt-6">
                    <h4 className="text-xs font-bold uppercase tracking-widest text-[#32BDE0]">
                      Technical Skills
                    </h4>
                    <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {skillCategories.map((cat) => (
                        <div
                          key={cat.id}
                          className="rounded-xl border border-[#DCECF5] bg-[#F4FAFF] p-3.5"
                        >
                          <p className="text-xs font-bold text-[#172B3A]">
                            {cat.title}
                          </p>
                          <p className="mt-1 text-xs text-[#647B8B]">
                            {cat.skills.map((s) => s.name).join(" · ")}
                          </p>
                        </div>
                      ))}
                    </div>
                  </section>

                  {/* Selected Projects */}
                  <section className="mt-5 sm:mt-6">
                    <h4 className="text-xs font-bold uppercase tracking-widest text-[#32BDE0]">
                      Projects
                    </h4>
                    <div className="mt-3 space-y-3">
                      {projects.map((p) => (
                        <div
                          key={p.id}
                          className="rounded-xl border border-[#DCECF5] bg-[#F4FAFF] p-3.5"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <h5 className="text-sm font-bold text-[#172B3A]">
                              {p.title}
                            </h5>
                            <span className="text-[10px] font-bold text-[#147DA5]">
                              {p.category}
                            </span>
                          </div>
                          <p className="mt-1 text-xs leading-relaxed text-[#647B8B]">
                            {p.description}
                          </p>
                        </div>
                      ))}
                    </div>
                  </section>

                  {/* Education */}
                  <section className="mt-5 sm:mt-6">
                    <h4 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#32BDE0]">
                      <GraduationCap size={14} />
                      Education Profile
                    </h4>
                    <div className="mt-3 space-y-2.5">
                      {resumeSnapshot.education.map((edu) => (
                        <div
                          key={edu.degree}
                          className="flex flex-col justify-between rounded-xl border border-[#DCECF5] bg-[#F4FAFF] px-3.5 py-2.5 sm:flex-row sm:items-center"
                        >
                          <div>
                            <p className="text-xs font-bold text-[#172B3A]">
                              {edu.degree}
                            </p>
                            <p className="text-xs text-[#647B8B]">
                              {edu.institution}
                            </p>
                          </div>
                          <span className="mt-1 text-xs font-bold text-[#147DA5] sm:mt-0">
                            {edu.year}
                          </span>
                        </div>
                      ))}
                    </div>
                  </section>

                  {/* Hobbies & Languages */}
                  <section className="mt-5 grid grid-cols-1 gap-3 border-t border-[#DCECF5] pt-4 text-xs sm:mt-6 sm:grid-cols-2 sm:gap-4 sm:pt-5">
                    <div>
                      <span className="font-bold uppercase tracking-wider text-[#147DA5]">
                        Languages:
                      </span>{" "}
                      <span className="text-[#647B8B]">
                        {resumeSnapshot.languages.join(", ")}
                      </span>
                    </div>
                    <div>
                      <span className="font-bold uppercase tracking-wider text-[#147DA5]">
                        Interests:
                      </span>{" "}
                      <span className="text-[#647B8B]">
                        {resumeSnapshot.hobbies.join(", ")}
                      </span>
                    </div>
                  </section>
                </article>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ResumeModal;

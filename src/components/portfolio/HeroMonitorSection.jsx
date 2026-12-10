/* eslint react/prop-types: off */
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  BookOpen,
  Download,
  LampDesk,
  Library,
  Monitor,
  Sparkles,
} from "lucide-react";
import { FaGithub, FaInstagram } from "react-icons/fa";
import { profile } from "../../data/portfolioData";

const HeroMonitorSection = ({
  lampOn,
  monitorOn,
  onToggleLamp,
  onToggleMonitor,
  onOpenAboutBook,
  onOpenResume,
  use3D,
}) => (
  <section
    id="home"
    className="relative flex min-h-screen flex-col justify-end pt-16 pb-10 sm:justify-center sm:pt-24 sm:pb-16 lg:pt-28"
  >
    {/* Mobile & Tablet 3D Workspace Showcase Window above Hero Card */}
    {use3D && (
      <div className="pointer-events-none mx-auto flex h-[215px] w-full max-w-7xl items-end justify-end px-4 pb-3 sm:h-[250px] lg:hidden">
        <span className="rounded-full border border-[#DCECF5] bg-white/85 px-3 py-1 text-[10px] font-semibold text-[#147DA5] shadow-sm backdrop-blur">
          Tap objects on desk to interact
        </span>
      </div>
    )}

    <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-6 px-4 sm:gap-10 sm:px-6 lg:grid-cols-12 lg:px-8">
      {/* Studio Display White Glass Card */}
      <motion.div
        className="studio-glass relative overflow-hidden rounded-3xl p-5 sm:p-9 lg:col-span-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Window Top Strip */}
        <div className="mb-4 flex items-center justify-between gap-2 border-b border-[#DCECF5] pb-3 sm:mb-6 sm:pb-4">
          <div className="flex min-w-0 items-center gap-1.5 sm:gap-2">
            <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#CDEEFF]" />
            <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#7DD3FC]" />
            <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#32BDE0]" />
            <span className="ml-1.5 truncate text-[11px] font-medium text-[#647B8B] sm:ml-2 sm:text-xs">
              workspace.thirumalarao.dev
            </span>
          </div>
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#CDEEFF] bg-[#EAF6FF] px-2.5 py-0.5 text-[10px] font-semibold text-[#147DA5] sm:px-3 sm:text-[11px]">
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                monitorOn ? "bg-[#32BDE0]" : "bg-[#647B8B]"
              }`}
            />
            {monitorOn ? "Active" : "Sleep"}
          </span>
        </div>

        {/* Availability Badge */}
        <div className="inline-flex items-center gap-2 rounded-full border border-[#CDEEFF] bg-[#EAF6FF] px-3 py-1 text-[11px] font-semibold text-[#147DA5] sm:px-3.5 sm:text-xs">
          <Sparkles size={13} className="shrink-0 text-[#32BDE0]" />
          <span>{profile.availability}</span>
        </div>

        {/* Required Hero Monitor Copy */}
        <h1 className="mt-4 text-[28px] font-extrabold leading-[1.15] tracking-tight text-[#172B3A] sm:mt-5 sm:text-5xl">
          {profile.greeting}
        </h1>
        <p className="mt-2.5 text-base font-bold text-[#147DA5] sm:mt-3 sm:text-xl">
          {profile.role}
        </p>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#647B8B] sm:mt-4 sm:text-base">
          {profile.tagline}
        </p>

        {/* Required CTA Buttons */}
        <div className="mt-6 flex flex-col gap-2.5 sm:mt-7 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
          <a
            href="#projects"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#32BDE0] px-6 py-3 text-sm font-semibold text-white shadow-cyan transition hover:-translate-y-0.5 hover:bg-[#147DA5] sm:w-auto"
          >
            Explore My Work
            <ArrowRight size={16} />
          </a>

          <button
            type="button"
            onClick={onOpenResume}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#CDEEFF] bg-[#EAF6FF] px-6 py-3 text-sm font-semibold text-[#147DA5] transition hover:-translate-y-0.5 hover:bg-[#CDEEFF] sm:w-auto"
          >
            <Download size={16} />
            Download Resume
          </button>
        </div>

        {/* Interactive Desk Controls */}
        <div className="mt-6 border-t border-[#DCECF5] pt-4 sm:mt-7 sm:pt-5">
          <p className="mb-2.5 text-[10px] font-semibold uppercase tracking-wider text-[#647B8B] sm:mb-3 sm:text-[11px]">
            Interactive Workspace Controls
          </p>
          <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
            <button
              type="button"
              onClick={onToggleLamp}
              className={`inline-flex items-center justify-center gap-1.5 rounded-full border px-3 py-2 text-xs font-semibold transition sm:justify-start sm:px-3.5 sm:py-1.5 ${
                lampOn
                  ? "border-[#32BDE0] bg-[#EAF6FF] text-[#147DA5]"
                  : "border-[#DCECF5] bg-white text-[#647B8B] hover:text-[#172B3A]"
              }`}
            >
              <LampDesk size={13} className={lampOn ? "text-[#32BDE0]" : ""} />
              Lamp: {lampOn ? "ON" : "OFF"}
            </button>

            <button
              type="button"
              onClick={onToggleMonitor}
              className={`inline-flex items-center justify-center gap-1.5 rounded-full border px-3 py-2 text-xs font-semibold transition sm:justify-start sm:px-3.5 sm:py-1.5 ${
                monitorOn
                  ? "border-[#32BDE0] bg-[#EAF6FF] text-[#147DA5]"
                  : "border-[#DCECF5] bg-white text-[#647B8B] hover:text-[#172B3A]"
              }`}
            >
              <Monitor size={13} className={monitorOn ? "text-[#32BDE0]" : ""} />
              Monitor: {monitorOn ? "ON" : "OFF"}
            </button>

            <button
              type="button"
              onClick={onOpenAboutBook}
              className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#DCECF5] bg-white px-3 py-2 text-xs font-semibold text-[#172B3A] transition hover:border-[#32BDE0] hover:bg-[#F4FAFF] sm:justify-start sm:px-3.5 sm:py-1.5"
            >
              <BookOpen size={13} className="text-[#32BDE0]" />
              Open Book
            </button>

            <a
              href="#skills"
              className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#DCECF5] bg-white px-3 py-2 text-xs font-semibold text-[#172B3A] transition hover:border-[#32BDE0] hover:bg-[#F4FAFF] sm:justify-start sm:px-3.5 sm:py-1.5"
            >
              <Library size={13} className="text-[#32BDE0]" />
              Bookshelf
            </a>
          </div>
        </div>

        {/* Social Links */}
        <div className="mt-5 flex items-center gap-3 text-xs text-[#647B8B] sm:mt-6">
          <span className="font-semibold uppercase tracking-wider">Connect:</span>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#DCECF5] bg-white text-[#172B3A] transition hover:border-[#32BDE0] hover:text-[#147DA5]"
          >
            <FaGithub size={15} />
          </a>
          <a
            href={profile.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#DCECF5] bg-white text-[#172B3A] transition hover:border-[#32BDE0] hover:text-[#147DA5]"
          >
            <FaInstagram size={15} />
          </a>
        </div>
      </motion.div>

      {/* Right Column: Desktop Hint */}
      <div className="hidden lg:col-span-6 lg:block">
        {use3D ? (
          <motion.div
            className="flex flex-col items-end justify-end"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            <div className="studio-glass max-w-xs rounded-2xl p-4 text-right">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#32BDE0]">
                Interactive 3D Workspace
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#647B8B]">
                Click the <span className="font-semibold text-[#172B3A]">Desk Lamp</span>,{" "}
                <span className="font-semibold text-[#172B3A]">Monitor</span>,{" "}
                <span className="font-semibold text-[#172B3A]">About Book</span>, or{" "}
                <span className="font-semibold text-[#172B3A]">Bookshelf</span> — or drag the coffee mug and desk cards.
              </p>
            </div>
          </motion.div>
        ) : (
          <div className="studio-glass rounded-3xl p-6 text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-[#32BDE0]">
              Clean 2D Studio View
            </p>
            <p className="mt-2 text-sm text-[#647B8B]">
              Scroll below to explore my interactive book, skills bookshelf, monitor project gallery, roadmap, and resume viewer.
            </p>
          </div>
        )}
      </div>
    </div>

    <a
      href="#about"
      className="studio-glass absolute bottom-5 left-1/2 hidden -translate-x-1/2 items-center gap-2 rounded-full px-4 py-1.5 text-[11px] font-semibold tracking-wider text-[#147DA5] lg:inline-flex"
    >
      SCROLL TO EXPLORE
      <ArrowDown size={13} className="animate-bounce text-[#32BDE0]" />
    </a>
  </section>
);

export default HeroMonitorSection;

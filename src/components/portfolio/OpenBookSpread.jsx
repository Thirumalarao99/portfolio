/* eslint react/prop-types: off */
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Code2,
  GraduationCap,
  Heart,
  MapPin,
  Sparkles,
} from "lucide-react";
import { useState } from "react";
import PortraitImage from "../../assets/images/Hero.jpeg";
import { aboutChapters, profile } from "../../data/portfolioData";

const chapterIcons = {
  intro: <Sparkles size={14} />,
  journey: <Code2 size={14} />,
  technical: <Code2 size={14} />,
  personal: <Heart size={14} />,
};

const OpenBookSpread = ({ compact = false }) => {
  const [chapterIndex, setChapterIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const current = aboutChapters[chapterIndex];

  const selectChapter = (nextIndex) => {
    if (nextIndex === chapterIndex) return;
    setDirection(nextIndex > chapterIndex ? 1 : -1);
    setChapterIndex(nextIndex);
  };

  return (
    <div className="relative mx-auto w-full max-w-5xl">
      {/* Sky-Blue Hardcover Book Binding */}
      <div className="rounded-3xl border border-[#CDEEFF] bg-gradient-to-br from-[#EAF6FF] via-[#CDEEFF] to-[#DCECF5] p-2 shadow-glass sm:rounded-[28px] sm:p-4">
        <div className="relative grid grid-cols-1 overflow-hidden rounded-2xl border border-[#DCECF5] bg-white shadow-inner md:grid-cols-2">
          {/* Center Spine Crease */}
          <div
            className="pointer-events-none absolute top-0 bottom-0 left-1/2 z-10 hidden w-7 -translate-x-1/2 bg-gradient-to-r from-[#DCECF5]/20 via-[#147DA5]/15 to-[#DCECF5]/20 md:block"
            aria-hidden="true"
          />

          {/* Left Page */}
          <div className="flex flex-col justify-between border-b border-[#DCECF5] bg-[#F4FAFF] p-4 sm:p-8 md:border-r md:border-b-0">
            <div>
              <div className="flex items-center justify-between border-b border-[#DCECF5] pb-2.5 sm:pb-3">
                <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#32BDE0] sm:text-[11px]">
                  DEVELOPER NOTEBOOK
                </span>
                <span className="text-xs font-medium text-[#647B8B]">
                  Page {String(chapterIndex * 2 + 1).padStart(2, "0")}
                </span>
              </div>

              <div className="mt-4 flex flex-row items-center gap-3.5 sm:mt-5 sm:gap-5">
                <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl border-4 border-white shadow-card sm:h-32 sm:w-28">
                  <img
                    src={PortraitImage}
                    alt="Portrait of Uppala Thirumalarao"
                    className="h-full w-full object-cover object-top"
                    loading="lazy"
                  />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#147DA5] sm:text-xs">
                    {profile.role}
                  </p>
                  <h3 className="mt-0.5 text-lg font-bold tracking-tight text-[#172B3A] sm:mt-1 sm:text-2xl">
                    {profile.fullName}
                  </h3>
                  <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-[11px] text-[#647B8B] sm:mt-2.5 sm:text-xs">
                    <span className="inline-flex items-center gap-1">
                      <MapPin size={12} className="shrink-0 text-[#32BDE0]" />
                      {profile.location}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <GraduationCap size={12} className="shrink-0 text-[#147DA5]" />
                      Graduated 2023
                    </span>
                  </div>
                </div>
              </div>

              {/* Chapter Selection Tabs */}
              <div className="mt-5 sm:mt-6">
                <p className="mb-2 text-[10px] font-semibold uppercase tracking-widest text-[#647B8B] sm:mb-2.5 sm:text-[11px]">
                  Chapters
                </p>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {aboutChapters.map((chapter, idx) => {
                    const active = idx === chapterIndex;
                    return (
                      <button
                        key={chapter.id}
                        type="button"
                        onClick={() => selectChapter(idx)}
                        className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-left text-xs font-semibold transition sm:py-2.5 ${
                          active
                            ? "border-[#32BDE0] bg-[#32BDE0] text-white shadow-cyan"
                            : "border-[#DCECF5] bg-white text-[#172B3A] hover:border-[#32BDE0] hover:bg-[#EAF6FF]"
                        }`}
                      >
                        <span className="shrink-0">{chapterIcons[chapter.id]}</span>
                        <span className="truncate">{chapter.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {!compact && (
              <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[#DCECF5] pt-3.5 text-xs text-[#647B8B] sm:mt-6 sm:pt-4">
                <span>U Thirumalarao · Portfolio</span>
                <a
                  href={`mailto:${profile.email}`}
                  className="break-all font-semibold text-[#147DA5] underline-offset-4 hover:underline"
                >
                  {profile.email}
                </a>
              </div>
            )}
          </div>

          {/* Right Page */}
          <div className="white-book-paper relative flex min-h-[290px] flex-col justify-between p-4 sm:min-h-[340px] sm:p-8">
            <div className="flex items-center justify-between border-b border-[#DCECF5] pb-2.5 sm:pb-3">
              <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#32BDE0] sm:text-[11px]">
                {current.label}
              </span>
              <span className="text-xs font-medium text-[#647B8B]">
                Page {String(chapterIndex * 2 + 2).padStart(2, "0")}
              </span>
            </div>

            <div className="relative my-auto overflow-hidden py-4 sm:py-5">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={current.id}
                  custom={direction}
                  initial={{
                    opacity: 0,
                    rotateY: direction > 0 ? 14 : -14,
                    x: direction > 0 ? 18 : -18,
                  }}
                  animate={{ opacity: 1, rotateY: 0, x: 0 }}
                  exit={{
                    opacity: 0,
                    rotateY: direction > 0 ? -14 : 14,
                    x: direction > 0 ? -18 : 18,
                  }}
                  transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                  style={{ transformPerspective: 1000 }}
                >
                  <h4 className="text-lg font-bold tracking-tight text-[#147DA5] sm:text-2xl">
                    {current.title}
                  </h4>
                  <div className="mt-3 space-y-3 text-sm leading-relaxed text-[#172B3A] sm:mt-4 sm:space-y-3.5">
                    {current.body.map((paragraph, pIdx) => (
                      <p key={pIdx}>{paragraph}</p>
                    ))}
                  </div>
                  <div className="mt-4 flex flex-wrap gap-1.5 sm:mt-5 sm:gap-2">
                    {current.highlights.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-[#CDEEFF] bg-[#EAF6FF] px-2.5 py-1 text-[11px] font-semibold text-[#147DA5] sm:px-3 sm:text-xs"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Page Turn Controls */}
            <div className="flex items-center justify-between gap-2 border-t border-[#DCECF5] pt-3.5 sm:pt-4">
              <button
                type="button"
                onClick={() => selectChapter(Math.max(0, chapterIndex - 1))}
                disabled={chapterIndex === 0}
                className="inline-flex items-center gap-1 rounded-full border border-[#DCECF5] bg-[#F4FAFF] px-3 py-1.5 text-xs font-semibold text-[#172B3A] transition hover:border-[#32BDE0] hover:bg-[#EAF6FF] disabled:cursor-not-allowed disabled:opacity-40 sm:px-3.5"
              >
                <ChevronLeft size={14} />
                <span className="hidden sm:inline">Prev Page</span>
                <span className="sm:hidden">Prev</span>
              </button>

              <div className="flex items-center gap-1.5">
                {aboutChapters.map((c, idx) => (
                  <button
                    key={c.id}
                    type="button"
                    aria-label={`Go to ${c.label}`}
                    onClick={() => selectChapter(idx)}
                    className={`h-2 rounded-full transition-all ${
                      idx === chapterIndex ? "w-5 bg-[#32BDE0]" : "w-2 bg-[#CDEEFF]"
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={() =>
                  selectChapter(Math.min(aboutChapters.length - 1, chapterIndex + 1))
                }
                disabled={chapterIndex === aboutChapters.length - 1}
                className="inline-flex items-center gap-1 rounded-full border border-[#DCECF5] bg-[#F4FAFF] px-3 py-1.5 text-xs font-semibold text-[#172B3A] transition hover:border-[#32BDE0] hover:bg-[#EAF6FF] disabled:cursor-not-allowed disabled:opacity-40 sm:px-3.5"
              >
                <span className="hidden sm:inline">Next Page</span>
                <span className="sm:hidden">Next</span>
                <ChevronRight size={14} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OpenBookSpread;

/* eslint react/prop-types: off */
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Compass,
  FileText,
  GraduationCap,
  Layers,
  Rocket,
  Sparkles,
} from "lucide-react";
import { careerMilestones } from "../../data/portfolioData";

const milestoneIcons = [
  <GraduationCap key="edu" size={18} />,
  <Sparkles key="spec" size={18} />,
  <Layers key="proj" size={18} />,
  <Rocket key="next" size={18} />,
];

const ExperienceRoadmapSection = ({ onOpenResume }) => (
  <section id="experience" className="relative bg-[#F4FAFF]/90 py-16 backdrop-blur-sm sm:py-24">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <motion.div
        className="mb-10 flex flex-col justify-between gap-4 sm:mb-12 sm:flex-row sm:items-end"
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.5 }}
      >
        <div>
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#32BDE0]">
            <Compass size={14} />
            Career Roadmap · Journey
          </span>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#172B3A] sm:text-4xl">
            Education &amp;{" "}
            <span className="text-[#147DA5]">frontend journey.</span>
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-[#647B8B]">
            A clear timeline of my academic background, hands-on React.js development, and project milestones.
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenResume}
          className="inline-flex w-fit items-center gap-2 rounded-full border border-[#CDEEFF] bg-white px-5 py-2.5 text-xs font-semibold text-[#147DA5] shadow-card transition hover:border-[#32BDE0] hover:bg-[#EAF6FF]"
        >
          <FileText size={14} className="text-[#32BDE0]" />
          View Resume Document
          <ArrowUpRight size={14} />
        </button>
      </motion.div>

      {/* Light Blue Timeline with Cyan Milestone Indicators */}
      <div className="relative mx-auto max-w-4xl">
        <motion.div
          className="absolute top-3 bottom-3 left-[18px] w-1 origin-top rounded-full bg-gradient-to-b from-[#32BDE0] via-[#CDEEFF] to-[#147DA5] sm:left-1/2 sm:-translate-x-1/2"
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          aria-hidden="true"
        />

        <div className="space-y-6 sm:space-y-8">
          {careerMilestones.map((item, idx) => {
            const isLeft = idx % 2 === 0;
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className={`relative flex flex-col pl-12 sm:w-1/2 sm:pl-0 ${
                  isLeft ? "sm:pr-10 sm:self-start" : "sm:ml-auto sm:pl-10"
                }`}
              >
                {/* Cyan Milestone Marker */}
                <span
                  className={`absolute top-5 left-0 flex h-10 w-10 items-center justify-center rounded-full border-2 border-white bg-[#32BDE0] text-white shadow-cyan sm:top-6 ${
                    isLeft
                      ? "sm:left-auto sm:-right-[20px]"
                      : "sm:-left-[20px]"
                  }`}
                >
                  {milestoneIcons[idx]}
                </span>

                <div className="studio-card rounded-2xl p-4 transition hover:-translate-y-1 hover:border-[#32BDE0] sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#32BDE0] sm:text-[11px]">
                      {item.type}
                    </span>
                    <span className="rounded-full border border-[#CDEEFF] bg-[#EAF6FF] px-2.5 py-0.5 text-[10px] font-semibold text-[#147DA5] sm:px-3 sm:text-[11px]">
                      {item.period}
                    </span>
                  </div>

                  <h3 className="mt-2 text-base font-bold text-[#172B3A] sm:mt-2.5 sm:text-lg">
                    {item.title}
                  </h3>
                  <p className="mt-0.5 text-xs font-semibold text-[#147DA5]">
                    {item.organization}
                  </p>
                  <p className="mt-2.5 text-xs leading-relaxed text-[#647B8B] sm:mt-3 sm:text-sm">
                    {item.summary}
                  </p>

                  <div className="mt-3.5 flex flex-wrap gap-1.5 sm:mt-4">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-[#DCECF5] bg-[#F4FAFF] px-2.5 py-0.5 text-[10px] font-medium text-[#172B3A] sm:text-[11px]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </div>
  </section>
);

export default ExperienceRoadmapSection;

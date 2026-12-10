/* eslint react/prop-types: off */
import { AnimatePresence, motion } from "framer-motion";
import {
  BookMarked,
  Braces,
  Code2,
  Cpu,
  Layers3,
  PanelsTopLeft,
  Waypoints,
  Wrench,
} from "lucide-react";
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
import { services, skillCategories } from "../../data/portfolioData";

const skillIconMap = {
  "React.js": <FaReact className="text-[#32BDE0]" />,
  HTML5: <FaHtml5 className="text-[#147DA5]" />,
  CSS3: <FaCss3Alt className="text-[#32BDE0]" />,
  "Tailwind CSS": <SiTailwindcss className="text-[#32BDE0]" />,
  JavaScript: <FaJs className="text-[#147DA5]" />,
  "Node.js": <FaNodeJs className="text-[#147DA5]" />,
  "Responsive UI Design": <PanelsTopLeft className="text-[#32BDE0]" />,
  "Reusable Components": <Braces className="text-[#147DA5]" />,
  "Interface Implementation": <Layers3 className="text-[#32BDE0]" />,
  "REST API Integration": <Waypoints className="text-[#32BDE0]" />,
  Git: <FaGitAlt className="text-[#147DA5]" />,
  GitHub: <FaGithub className="text-[#172B3A]" />,
};

const categoryIconMap = {
  frontend: <Layers3 size={18} />,
  languages: <Cpu size={18} />,
  uiux: <Code2 size={18} />,
  tools: <Wrench size={18} />,
};

const SkillsBookshelfSection = ({ selectedCategoryId, onSelectCategory }) => {
  const activeCategory =
    skillCategories.find((c) => c.id === selectedCategoryId) || skillCategories[0];

  return (
    <section id="skills" className="relative bg-[#F4FAFF]/90 py-16 backdrop-blur-sm sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          className="mb-8 flex flex-col justify-between gap-4 sm:mb-10 md:flex-row md:items-end"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.5 }}
        >
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#32BDE0]">
              <BookMarked size={14} />
              Interactive Bookshelf · Skills
            </span>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#172B3A] sm:text-4xl">
              My frontend toolkit,{" "}
              <span className="text-[#147DA5]">organized on the shelf.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#647B8B]">
            Select any book volume below—or click a book on the 3D wall shelf—to view the technologies I use to build clean React.js interfaces.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Left: Bookshelf Book Volumes */}
          <div className="studio-card flex flex-col justify-between rounded-3xl p-4 sm:p-6 lg:col-span-5">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-widest text-[#647B8B]">
                Bookshelf Categories
              </p>

              <div className="mt-4 grid grid-cols-2 gap-2.5 sm:mt-5 sm:grid-cols-4 sm:gap-3 lg:grid-cols-2">
                {skillCategories.map((category) => {
                  const isSelected = category.id === activeCategory.id;
                  return (
                    <motion.button
                      key={category.id}
                      type="button"
                      onClick={() => onSelectCategory(category.id)}
                      whileHover={{ y: -4 }}
                      whileTap={{ scale: 0.98 }}
                      className={`group relative flex min-h-[110px] flex-col justify-between overflow-hidden rounded-2xl border p-3.5 text-left transition sm:min-h-[132px] sm:p-4 ${
                        isSelected
                          ? "border-[#32BDE0] bg-[#EAF6FF] shadow-cyan"
                          : "border-[#DCECF5] bg-white hover:border-[#32BDE0] hover:bg-[#F4FAFF]"
                      }`}
                    >
                      <span
                        className="absolute top-0 bottom-0 left-0 w-1.5 sm:w-2"
                        style={{ backgroundColor: category.spineColor }}
                      />
                      <div className="pl-1.5 sm:pl-2">
                        <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[#F4FAFF] text-[#147DA5] sm:h-9 sm:w-9">
                          {categoryIconMap[category.id]}
                        </span>
                      </div>
                      <div className="pl-1.5 sm:pl-2">
                        <h3 className="text-xs font-bold text-[#172B3A] sm:text-sm">
                          {category.title}
                        </h3>
                        <p className="mt-0.5 text-[10px] font-medium text-[#647B8B] sm:mt-1 sm:text-[11px]">
                          {category.skills.length} skills
                        </p>
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </div>

            <div className="mt-5 rounded-2xl border border-[#CDEEFF] bg-gradient-to-r from-[#EAF6FF] via-[#CDEEFF] to-[#EAF6FF] px-4 py-2 sm:mt-6 sm:py-2.5">
              <div className="flex items-center justify-between text-[10px] font-semibold tracking-wider text-[#147DA5] sm:text-[11px]">
                <span>SHELF · REACT.JS &amp; FRONTEND</span>
                <span>{activeCategory.skills.length} ITEMS</span>
              </div>
            </div>
          </div>

          {/* Right: Active Book Volume Cards */}
          <div className="studio-card rounded-3xl p-4 sm:p-8 lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.26 }}
              >
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#DCECF5] pb-4">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EAF6FF] text-[#32BDE0]">
                      {categoryIconMap[activeCategory.id]}
                    </span>
                    <div>
                      <h3 className="text-lg font-bold text-[#172B3A] sm:text-xl">
                        {activeCategory.title}
                      </h3>
                      <p className="text-xs text-[#647B8B]">
                        {activeCategory.subtitle}
                      </p>
                    </div>
                  </div>
                  <span className="rounded-full border border-[#CDEEFF] bg-[#EAF6FF] px-3 py-1 text-[11px] font-semibold text-[#147DA5]">
                    {activeCategory.skills.length} Core Skills
                  </span>
                </div>

                <div className="mt-5 grid grid-cols-1 gap-3 sm:mt-6 sm:grid-cols-2 sm:gap-3.5">
                  {activeCategory.skills.map((skill) => (
                    <motion.div
                      key={skill.name}
                      whileHover={{ y: -3 }}
                      className="flex items-start gap-3 rounded-2xl border border-[#DCECF5] bg-[#F4FAFF]/70 p-3.5 transition hover:border-[#32BDE0] hover:bg-white hover:shadow-card sm:gap-3.5 sm:p-4"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#DCECF5] bg-white text-xl shadow-sm sm:h-11 sm:w-11 sm:text-2xl">
                        {skillIconMap[skill.name] || <Code2 className="text-[#32BDE0]" />}
                      </span>
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                          <h4 className="text-sm font-bold text-[#172B3A] sm:text-base">{skill.name}</h4>
                          <span className="rounded-full bg-[#EAF6FF] px-2 py-0.5 text-[10px] font-semibold text-[#147DA5]">
                            {skill.level}
                          </span>
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-[#647B8B]">
                          {skill.note}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Clean White Service Highlights */}
        <div className="mt-8 grid grid-cols-1 gap-3.5 sm:mt-10 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
          {services.map((service) => (
            <div
              key={service.number}
              className="studio-card rounded-2xl p-4 transition hover:-translate-y-1 hover:border-[#32BDE0] sm:p-5"
            >
              <span className="text-xs font-bold uppercase tracking-wider text-[#32BDE0]">
                {service.number} · Focus
              </span>
              <h3 className="mt-1.5 text-base font-bold text-[#172B3A] sm:mt-2">
                {service.title}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#647B8B] sm:mt-1.5">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsBookshelfSection;

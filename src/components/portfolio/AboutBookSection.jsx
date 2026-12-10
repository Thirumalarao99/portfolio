/* eslint react/prop-types: off */
import { motion } from "framer-motion";
import { BookOpen, Maximize2 } from "lucide-react";
import OpenBookSpread from "./OpenBookSpread";

const AboutBookSection = ({ onOpenModal }) => (
  <section id="about" className="relative bg-white/85 py-16 backdrop-blur-sm sm:py-24">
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
            <BookOpen size={14} />
            Interactive Book · About Me
          </span>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-[#172B3A] sm:text-4xl">
            Read through my{" "}
            <span className="text-[#147DA5]">developer notebook.</span>
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-[#647B8B]">
            Click any chapter tab inside the book—or click the About Me book on the 3D desk—to explore my background, React.js journey, technical interests, and hobbies.
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenModal}
          className="inline-flex w-fit items-center gap-2 rounded-full border border-[#CDEEFF] bg-[#EAF6FF] px-5 py-2.5 text-xs font-semibold text-[#147DA5] transition hover:bg-[#CDEEFF]"
        >
          <Maximize2 size={14} className="text-[#32BDE0]" />
          Open Full Book View
        </button>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55 }}
      >
        <OpenBookSpread />
      </motion.div>
    </div>
  </section>
);

export default AboutBookSection;

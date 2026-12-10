/* eslint react/prop-types: off */
import { AnimatePresence, motion } from "framer-motion";
import { BookOpen, X } from "lucide-react";
import { useEffect } from "react";
import OpenBookSpread from "./OpenBookSpread";

const OpenBookModal = ({ isOpen, onClose }) => {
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
          aria-label="About Me Interactive Book"
        >
          <motion.div
            className="relative max-h-[90dvh] w-full max-w-5xl overflow-y-auto rounded-3xl"
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 18 }}
            transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-20 mb-2.5 flex items-center justify-between rounded-full border border-[#DCECF5] bg-white/95 px-4 py-2 shadow-card backdrop-blur sm:mb-3">
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#147DA5]">
                <BookOpen size={15} className="text-[#32BDE0]" />
                About Me · Open Book
              </span>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#EAF6FF] px-3.5 py-1.5 text-xs font-semibold text-[#147DA5] transition hover:bg-[#CDEEFF]"
              >
                <X size={14} />
                Close
              </button>
            </div>
            <OpenBookSpread compact />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default OpenBookModal;

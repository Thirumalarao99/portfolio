/* eslint react/prop-types: off */
import { AnimatePresence, motion } from "framer-motion";
import { Monitor } from "lucide-react";

const LoadingScreen = ({ visible }) => (
  <AnimatePresence>
    {visible && (
      <motion.div
        className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#FFFFFF] px-6 text-center"
        initial={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        aria-live="polite"
      >
        <motion.div
          className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#DCECF5] bg-[#EAF6FF] text-[#147DA5] shadow-card"
          initial={{ scale: 0.88, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.4 }}
        >
          <Monitor size={24} />
        </motion.div>

        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#32BDE0]">
          Developer Workspace
        </p>
        <h2 className="mt-2 text-xl font-bold tracking-tight text-[#172B3A] sm:text-2xl">
          Preparing U Thirumalarao&apos;s Portfolio
        </h2>

        <div className="mt-6 h-1.5 w-52 overflow-hidden rounded-full bg-[#EAF6FF]">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-[#32BDE0] to-[#147DA5]"
            initial={{ x: "-100%" }}
            animate={{ x: "0%" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          />
        </div>
      </motion.div>
    )}
  </AnimatePresence>
);

export default LoadingScreen;

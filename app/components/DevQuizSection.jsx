// app/components/DevQuizSection.jsx
"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";

const DevQuizSection = () => {
  const [showModal, setShowModal] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: 0.1 }}
      className="bg-white/90 dark:bg-gray-800/80 border border-gray-200/80 dark:border-gray-700/80 hover:border-[#7c3aed]/50 p-5 sm:p-6 rounded-xl shadow-sm hover:shadow-md transition-all duration-200 relative flex flex-col justify-between"
    >
      <div>
        <span className="inline-block text-xs font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#7c3aed]/15 text-[#7c3aed] dark:text-[#a78bfa] mb-3">
          Interactive
        </span>
        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
          Which Dev Are You? 🤔
        </h3>
        <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed mb-4">
          Ever wondered what kind of developer you truly are? Take a quick interactive quiz to find out.
        </p>
      </div>
      <button
        type="button"
        onClick={() => setShowModal(true)}
        className="w-full sm:w-fit px-4 py-2 bg-gray-100 dark:bg-gray-700/70 text-gray-800 dark:text-white rounded-lg hover:bg-[#7c3aed] hover:text-white border border-gray-200 dark:border-gray-600 hover:border-transparent transition-all duration-200 text-sm font-semibold"
      >
        Take the Quiz →
      </button>

      {showModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.92 }}
            className="bg-white dark:bg-[#131318] border border-gray-200 dark:border-gray-700 p-6 rounded-2xl shadow-2xl text-center relative max-w-sm w-full"
          >
            <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
              Quiz Coming Soon!
            </h4>
            <p className="text-sm text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
              Our &ldquo;Which Dev Are You?&rdquo; quiz is under construction. Stay tuned for an exciting experience!
            </p>
            <button
              type="button"
              onClick={() => setShowModal(false)}
              className="px-6 py-2.5 bg-gradient-to-r from-[#7c3aed] to-indigo-600 text-white rounded-lg shadow-sm hover:opacity-95 font-semibold text-sm"
            >
              Got it!
            </button>
          </motion.div>
        </div>
      )}
    </motion.div>
  );
};

export default DevQuizSection;

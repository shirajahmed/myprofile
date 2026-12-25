// app/components/ComplimentGenerator.jsx
"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";

const ComplimentGenerator = () => {
  const [currentCompliment, setCurrentCompliment] = useState(
    "Click the button for a boost!"
  );
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const generateCompliment = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetch("/api/compliment-generator");
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      setCurrentCompliment(data.compliment);
    } catch (err) {
      setError("Failed to generate compliment. Please try again.");
      console.error("Error fetching compliment:", err);
      setCurrentCompliment("Oops! Couldn't get a compliment right now. Try again!");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: 0.15 }}
      className="bg-white/90 dark:bg-gray-800/80 border border-gray-200/80 dark:border-gray-700/80 hover:border-[#7c3aed]/50 p-5 sm:p-6 rounded-xl shadow-sm hover:shadow-md transition-all duration-200 flex flex-col justify-between"
    >
      <div>
        <span className="inline-block text-xs font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#7c3aed]/15 text-[#7c3aed] dark:text-[#a78bfa] mb-3">
          Morale Boost
        </span>
        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
          Compliment Generator ✨
        </h3>
        <p className="text-sm text-gray-600 dark:text-gray-300 italic mb-4 leading-relaxed">
          {isLoading ? "Generating compliment..." : error || currentCompliment}
        </p>
      </div>
      <button
        type="button"
        onClick={generateCompliment}
        disabled={isLoading}
        className="w-full sm:w-fit px-4 py-2 bg-gray-100 dark:bg-gray-700/70 text-gray-800 dark:text-white rounded-lg hover:bg-[#7c3aed] hover:text-white border border-gray-200 dark:border-gray-600 hover:border-transparent transition-all duration-200 text-sm font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
      >
        Make me smile 😊
      </button>
    </motion.div>
  );
};

export default ComplimentGenerator;

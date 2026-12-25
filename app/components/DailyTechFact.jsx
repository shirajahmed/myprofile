// app/components/DailyTechFact.jsx
"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

const DailyTechFact = () => {
  const [content, setContent] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDailyFact = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const response = await fetch("/api/daily-fact");
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        setContent(data.fact);
      } catch (err) {
        setError("Failed to load daily fact. Please try again.");
        console.error("Error fetching daily fact:", err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchDailyFact();
  }, []);

  if (isLoading) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="bg-white/90 dark:bg-gray-800/80 border border-gray-200/80 dark:border-gray-700/80 p-5 sm:p-6 rounded-xl shadow-sm flex items-center justify-center min-h-[160px]"
      >
        <p className="text-sm font-medium text-gray-500 dark:text-gray-400 animate-pulse">
          Loading daily tech fact...
        </p>
      </motion.div>
    );
  }

  if (error) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="bg-white/90 dark:bg-gray-800/80 border border-gray-200/80 dark:border-gray-700/80 p-5 sm:p-6 rounded-xl shadow-sm flex flex-col items-center justify-center min-h-[160px]"
      >
        <p className="text-sm font-medium text-red-500 dark:text-red-400">{error}</p>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="bg-white/90 dark:bg-gray-800/80 border border-gray-200/80 dark:border-gray-700/80 hover:border-[#7c3aed]/50 p-5 sm:p-6 rounded-xl shadow-sm hover:shadow-md transition-all duration-200 flex flex-col justify-between"
    >
      <div>
        <span className="inline-block text-xs font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#7c3aed]/15 text-[#7c3aed] dark:text-[#a78bfa] mb-3">
          Daily Byte
        </span>
        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
          Tech Fact / Humor 😂
        </h3>
        <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 leading-relaxed">
          {content}
        </p>
      </div>
    </motion.div>
  );
};

export default DailyTechFact;

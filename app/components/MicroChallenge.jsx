// app/components/MicroChallenge.jsx
"use client";

import React, { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";

const MicroChallenge = () => {
  const [currentChallenge, setCurrentChallenge] = useState(null);
  const [showAnswerModal, setShowAnswerModal] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchChallenge = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetch("/api/micro-challenges");
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      setCurrentChallenge(data);
    } catch (err) {
      setError("Failed to load challenge. Please try again.");
      console.error("Error fetching micro challenge:", err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchChallenge();
  }, [fetchChallenge]);

  const handleRefresh = () => {
    setShowAnswerModal(false); // Hide answer if open
    fetchChallenge(); // Fetch a new challenge
  };

  if (isLoading) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="bg-white/90 dark:bg-gray-800/80 border border-gray-200/80 dark:border-gray-700/80 p-5 sm:p-6 rounded-xl shadow-sm flex items-center justify-center min-h-[180px]"
      >
        <p className="text-sm font-medium text-gray-500 dark:text-gray-400 animate-pulse">
          Loading JS challenge...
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
        className="bg-white/90 dark:bg-gray-800/80 border border-gray-200/80 dark:border-gray-700/80 p-5 sm:p-6 rounded-xl shadow-sm flex flex-col items-center justify-center min-h-[180px] text-center"
      >
        <p className="text-sm font-medium text-red-500 dark:text-red-400 mb-3">{error}</p>
        <button
          type="button"
          onClick={fetchChallenge}
          className="px-4 py-2 bg-[#7c3aed] text-white rounded-lg hover:bg-[#6d28d9] transition-colors text-sm font-medium"
        >
          Retry
        </button>
      </motion.div>
    );
  }

  if (!currentChallenge) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="bg-white/90 dark:bg-gray-800/80 border border-gray-200/80 dark:border-gray-700/80 p-5 sm:p-6 rounded-xl shadow-sm flex items-center justify-center min-h-[180px]"
      >
        <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
          No challenge available.
        </p>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="bg-white/90 dark:bg-gray-800/80 border border-gray-200/80 dark:border-gray-700/80 hover:border-[#7c3aed]/50 p-5 sm:p-6 rounded-xl shadow-sm hover:shadow-md transition-all duration-200 relative flex flex-col justify-between"
    >
      <div>
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="inline-block text-xs font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#7c3aed]/15 text-[#7c3aed] dark:text-[#a78bfa]">
            JS Micro Challenge
          </span>
          <span className="text-xs font-mono text-gray-400">30s</span>
        </div>
        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-3">
          What does this log? 💡
        </h3>
        <div className="bg-gray-900 text-gray-100 p-3.5 rounded-lg font-mono text-sm break-words border border-gray-800">
          <span className="text-purple-400">console</span>
          <span className="text-gray-400">.</span>
          <span className="text-blue-400">log</span>
          <span className="text-gray-400">(</span>
          <span className="text-amber-300">{currentChallenge.question}</span>
          <span className="text-gray-400">);</span>
        </div>
      </div>

      <div className="flex items-center gap-2.5 mt-4">
        <button
          type="button"
          onClick={() => setShowAnswerModal(true)}
          className="flex-1 px-4 py-2 bg-gradient-to-r from-[#7c3aed] to-indigo-600 text-white rounded-lg shadow-sm hover:from-indigo-600 hover:to-[#7c3aed] focus:outline-none focus:ring-2 focus:ring-[#7c3aed] transition-all text-sm font-semibold"
        >
          Show Answer
        </button>
        <button
          type="button"
          onClick={handleRefresh}
          className="px-4 py-2 bg-gray-100 dark:bg-gray-700/70 text-gray-700 dark:text-gray-200 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 border border-gray-200 dark:border-gray-600 transition-colors text-sm font-medium"
        >
          Next
        </button>
      </div>

      {showAnswerModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-xl relative max-w-lg w-full"
          >
            <h4 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">
              Answer & Explanation
            </h4>
            <p className="text-gray-700 dark:text-gray-200 text-lg mb-2">
              <span className="font-semibold">Question:</span>{" "}
              {currentChallenge.question}
            </p>
            <p className="text-gray-700 dark:text-gray-200 text-lg mb-4">
              <span className="font-semibold">Answer:</span>{" "}
              <span className="font-mono text-green-600 dark:text-green-400">
                {currentChallenge.answer}
              </span>
            </p>
            <p className="text-gray-600 dark:text-gray-300 text-base mb-6">
              <span className="font-semibold">Explanation:</span>{" "}
              {currentChallenge.explanation}
            </p>
            <button
              onClick={() => setShowAnswerModal(false)}
              className="px-6 py-3 bg-orange-600 text-white rounded-lg shadow-md hover:bg-orange-700 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2"
            >
              Close
            </button>
          </motion.div>
        </div>
      )}
    </motion.div>
  );
};

export default MicroChallenge;

// app/components/AIPromptOfTheDay.jsx
"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

const aiPrompts = [
  "Generate a short story about a sentient AI who discovers art.",
  "Describe a future where AI handles all mundane tasks, and humans pursue creative endeavors.",
  "What are the ethical implications of using AI for personalized education?",
  "Write a poem from the perspective of an AI learning about human emotions.",
  "Design a new AI-powered gadget that solves an everyday problem.",
];

const AIPromptOfTheDay = () => {
  const [prompt, setPrompt] = useState("");

  useEffect(() => {
    const today = new Date();
    const day = today.getDate();
    setPrompt(aiPrompts[day % aiPrompts.length]);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: 0.05 }}
      className="bg-white/90 dark:bg-gray-800/80 border border-gray-200/80 dark:border-gray-700/80 hover:border-[#7c3aed]/50 p-5 sm:p-6 rounded-xl shadow-sm hover:shadow-md transition-all duration-200 flex flex-col justify-between"
    >
      <div>
        <span className="inline-block text-xs font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#7c3aed]/15 text-[#7c3aed] dark:text-[#a78bfa] mb-3">
          AI Engineering
        </span>
        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
          Prompt of the Day 🤖
        </h3>
        <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 leading-relaxed italic">
          &ldquo;{prompt}&rdquo;
        </p>
      </div>
    </motion.div>
  );
};

export default AIPromptOfTheDay;

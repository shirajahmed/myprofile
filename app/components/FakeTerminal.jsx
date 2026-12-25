// app/components/FakeTerminal.jsx
"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

const Typewriter = ({ text, delay, onTypingEnd }) => {
  const [currentText, setCurrentText] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (currentIndex < text.length) {
      const timeout = setTimeout(() => {
        setCurrentText((prevText) => prevText + text[currentIndex]);
        setCurrentIndex((prevIndex) => prevIndex + 1);
      }, delay);
      return () => clearTimeout(timeout);
    } else if (onTypingEnd) {
      onTypingEnd();
    }
  }, [currentIndex, delay, text, onTypingEnd]);

  return <span>{currentText}</span>;
};

const FakeTerminal = () => {
  const [showWhoamiResult, setShowWhoamiResult] = useState(false);
  const [showSkillsCommand, setShowSkillsCommand] = useState(false);
  const [showSkillsResult, setShowSkillsResult] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: 0.2 }}
      className="bg-gray-950 text-emerald-400 font-mono rounded-xl shadow-sm hover:shadow-md border border-gray-800 hover:border-[#7c3aed]/50 transition-all duration-200 overflow-hidden flex flex-col"
    >
      {/* Terminal Window Bar */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-gray-900 border-b border-gray-800">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
        </div>
        <span className="text-xs text-gray-400">shiraj@dev:~</span>
        <span className="w-8" />
      </div>

      <div className="p-5 text-sm space-y-3">
        <div>
          <div className="flex items-center">
            <span className="text-[#a78bfa] mr-2">➜</span>
            <span className="text-cyan-400 mr-2">~</span>
            <span className="text-gray-400">$</span>
            <span className="ml-2 text-white">
              <Typewriter
                text="whoami"
                delay={80}
                onTypingEnd={() => setShowWhoamiResult(true)}
              />
            </span>
          </div>
          {showWhoamiResult && (
            <p className="ml-6 mt-1 text-emerald-400">
              <Typewriter text="Shiraj — Senior Full-Stack, Shopify & AI Dev" delay={35} />
            </p>
          )}
        </div>

        <div>
          <div className="flex items-center">
            <span className="text-[#a78bfa] mr-2">➜</span>
            <span className="text-cyan-400 mr-2">~</span>
            <span className="text-gray-400">$</span>
            <span className="ml-2 text-white">
              {showWhoamiResult && (
                <Typewriter
                  text="cat stack.txt"
                  delay={80}
                  onTypingEnd={() => setShowSkillsResult(true)}
                />
              )}
            </span>
          </div>
          {showSkillsResult && (
            <p className="ml-6 mt-1 text-gray-300">
              <Typewriter text="Next.js • TypeScript • Shopify • RAG • MCP" delay={35} />
            </p>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default FakeTerminal;

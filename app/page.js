"use client";
import { useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { motion } from "framer-motion";
import { routeFade } from "./utils/animation";
import Link from "next/link";

import Sidebar from "./components/Sidebar";
import MainContent from "./components/MainContent";
import TopNavbar from "./components/TopNavbar";
import LiveClock from "./components/LiveClock";
import DailyTechFact from "./components/DailyTechFact";
import AIPromptOfTheDay from "./components/AIPromptOfTheDay";
import DevQuizSection from "./components/DevQuizSection";
import FakeTerminal from "./components/FakeTerminal";
import ComplimentGenerator from "./components/ComplimentGenerator";
import MicroChallenge from "./components/MicroChallenge";
import WeatherCard from "./components/WeatherCard";

const Tools = dynamic(() => import("./components/Tools"), { ssr: false });
const ContactFormModal = dynamic(() => import("./components/ContactFormModal"), {
  ssr: false,
});

export default function Home() {
  const [showTools, setShowTools] = useState(false);
  const [showContactForm, setShowContactForm] = useState(false);

  const handleContactFormSubmit = async (formData) => {
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to send message.");
      }

      // Success, modal will handle success message
    } catch (error) {
      console.error("Frontend form submission error:", error);
      throw error; // Re-throw to be caught by the modal's catch block
    }
  };

  return (
    <>
      <TopNavbar setShowTools={setShowTools} />
      <div className="max-w-7xl mx-auto grid grid-cols-12 gap-6 px-4 sm:px-6 lg:px-8 pt-24 pb-12">
        {/* Enhanced Sidebar */}
        <div className="h-fit col-span-12 lg:col-span-3">
          <Sidebar
            setShowTools={setShowTools}
            setShowContactForm={setShowContactForm}
          />
        </div>

        {/* Home Page Interactive Content */}
        <div className="col-span-12 lg:col-span-9">
          <MainContent>
            {/* Cover Image Banner */}
            <div className="w-full overflow-hidden">
              <Image
                src="/images/coverpic.webp"
                alt="Building Fast. Building Smart. Building For Impact."
                width={1200}
                height={630}
                priority
                sizes="(max-width: 1024px) 100vw, 75vw"
                className="w-full h-auto object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
            <motion.div
              className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6"
              variants={routeFade}
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              <div className="bg-white/90 dark:bg-gray-800/80 p-5 sm:p-6 rounded-xl shadow-sm hover:shadow-md border border-gray-200/80 dark:border-gray-700/80 hover:border-[#7c3aed]/50 transition-all duration-200 flex flex-col justify-between">
                <div>
                  <span className="inline-block text-xs font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#7c3aed]/15 text-[#7c3aed] dark:text-[#a78bfa] mb-3">
                    4+ Years Experience • Remote / Global
                  </span>
                  <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2 tracking-tight">
                    Full-Stack, <span className="text-[#7c3aed] dark:text-[#a78bfa]">Shopify &amp; AI</span> Developer
                  </h1>
                  <p className="text-gray-600 dark:text-gray-300 text-sm mb-4 leading-relaxed">
                    Building high-converting Next.js SaaS platforms, custom Shopify themes, RAG &amp; MCP AI agents, and scalable API integrations.
                  </p>
                  <p className="text-gray-500 dark:text-gray-400 text-xs font-mono mb-4">
                    Local Time: <LiveClock />
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row gap-2.5 mt-auto">
                  <button
                    type="button"
                    onClick={() => setShowContactForm(true)}
                    className="flex-1 px-4 py-2.5 text-center font-semibold bg-gradient-to-r from-[#7c3aed] to-indigo-600 text-white rounded-lg shadow-sm hover:from-indigo-600 hover:to-[#7c3aed] focus:outline-none focus:ring-2 focus:ring-[#7c3aed] focus:ring-offset-2 transition-all duration-200 text-sm"
                  >
                    Hire Me / Get Quote
                  </button>
                  <Link
                    href="/about"
                    className="flex-1 px-4 py-2.5 text-center font-semibold bg-gray-100 dark:bg-gray-700/70 text-gray-800 dark:text-white rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 border border-gray-200 dark:border-gray-600 transition-all duration-200 text-sm"
                  >
                    Services &amp; Resume
                  </Link>
                </div>
              </div>
              <MicroChallenge />
              <DailyTechFact />
              <AIPromptOfTheDay />
              <DevQuizSection />
              <ComplimentGenerator />

              <FakeTerminal />
              <WeatherCard />
            </motion.div>
          </MainContent>
        </div>

        {showTools && <Tools setShowTools={setShowTools} />}
      </div>

      <ContactFormModal
        show={showContactForm}
        onClose={() => setShowContactForm(false)}
        onSubmit={handleContactFormSubmit}
      />
    </>
  );
}

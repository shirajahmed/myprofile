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
      <div className="grid grid-cols-12 gap-6 px-5 my-14 lg:mb-0 md:mb-16 sm:px-20 md:px-32 lg:px-36 xl:px-48 mt-20">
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
                src="/images/coverpic.png"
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
              <div className="bg-white dark:bg-gray-800/90 p-6 rounded-xl shadow-lg hover:shadow-xl border border-gray-200 dark:border-gray-700/80 transition-all duration-300 hover:-translate-y-0.5 mb-6 flex flex-col justify-between">
                <div>
                  <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                    Welcome to my <span className="text-[#a65fa8]">Homepage!</span>
                  </h1>
                  <p className="text-gray-600 dark:text-gray-300 text-base sm:text-lg mb-4">
                    Current Date & Time: <br />
                    <LiveClock />
                  </p>
                </div>
                <Link
                  href="/chat"
                  className="w-full mt-auto px-6 py-3 text-center font-semibold bg-gradient-to-r from-[#a65fa8] to-purple-600 text-white rounded-lg shadow-md hover:from-purple-600 hover:to-[#a65fa8] focus:outline-none focus:ring-2 focus:ring-[#a65fa8] focus:ring-offset-2 transition-all duration-300"
                >
                  Start Anonymous Chat
                </Link>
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

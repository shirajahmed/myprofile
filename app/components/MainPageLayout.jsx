"use client";
import TopNavbar from "./TopNavbar";
import dynamic from "next/dynamic";
import { useState } from "react";

const Tools = dynamic(() => import("./Tools"), { ssr: false });

export default function MainPageLayout({ children }) {
  const [showTools, setShowTools] = useState(false);

  return (
    <>
      <TopNavbar setShowTools={setShowTools} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-12">
        {children}
      </div>
      {showTools && <Tools setShowTools={setShowTools} />}
    </>
  );
}

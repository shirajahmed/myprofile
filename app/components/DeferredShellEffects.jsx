"use client";
import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

const GravityMouseEffect = dynamic(() => import("./GravityMouseEffect"), {
  ssr: false,
});

const FloatingChatbotButton = dynamic(() => import("./FloatingChatbotButton"), {
  ssr: false,
});

export default function DeferredShellEffects() {
  const [mountDecorations, setMountDecorations] = useState(false);

  useEffect(() => {
    let id = null;
    const enable = () => setMountDecorations(true);
    if ("requestIdleCallback" in window) {
      id = window.requestIdleCallback(enable, { timeout: 1200 });
      return () => window.cancelIdleCallback(id);
    }
    id = window.setTimeout(enable, 400);
    return () => window.clearTimeout(id);
  }, []);

  return (
    <>
      {mountDecorations && <GravityMouseEffect />}
      {mountDecorations && <FloatingChatbotButton />}
    </>
  );
}

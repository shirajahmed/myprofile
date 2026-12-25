"use client";
import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

const GravityMouseEffect = dynamic(() => import("./GravityMouseEffect"), {
  ssr: false,
});

const FloatingChatbotButton = dynamic(() => import("./FloatingChatbotButton"), {
  ssr: false,
});

const ScrollProgressBar = dynamic(() => import("./ScrollProgressBar"), {
  ssr: false,
});

const FX_STORAGE_KEY = "gravityFxEnabled";

export default function DeferredShellEffects() {
  const [mountDecorations, setMountDecorations] = useState(false);
  const [fxEnabled, setFxEnabled] = useState(true);
  const [canShowToggle, setCanShowToggle] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(FX_STORAGE_KEY);
      if (saved === "false") setFxEnabled(false);
    } catch {
      // Ignore storage access issues
    }

    const isPointerFine = window.matchMedia("(pointer: fine)").matches;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    setCanShowToggle(isPointerFine && !prefersReduced);

    let id = null;
    const enable = () => setMountDecorations(true);
    if ("requestIdleCallback" in window) {
      id = window.requestIdleCallback(enable, { timeout: 1200 });
      return () => window.cancelIdleCallback(id);
    }
    id = window.setTimeout(enable, 400);
    return () => window.clearTimeout(id);
  }, []);

  const toggleFx = () => {
    setFxEnabled((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem(FX_STORAGE_KEY, String(next));
      } catch {
        // Ignore storage access issues
      }
      return next;
    });
  };

  return (
    <>
      {mountDecorations && <ScrollProgressBar />}
      {mountDecorations && fxEnabled && <GravityMouseEffect />}
      {mountDecorations && canShowToggle && (
        <button
          type="button"
          onClick={toggleFx}
          aria-pressed={fxEnabled}
          aria-label={
            fxEnabled
              ? "Disable background gravity effect"
              : "Enable background gravity effect"
          }
          title={fxEnabled ? "Background FX: On" : "Background FX: Off"}
          className={`fixed bottom-5 left-5 z-40 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-[11px] font-mono font-semibold backdrop-blur-md border transition-all shadow-sm ${
            fxEnabled
              ? "bg-[#7c3aed]/15 text-[#7c3aed] dark:text-[#a78bfa] border-[#7c3aed]/35 hover:bg-[#7c3aed]/25"
              : "bg-white/80 dark:bg-[#131318]/80 text-gray-500 dark:text-gray-400 border-gray-300/80 dark:border-gray-700/80 hover:text-gray-800 dark:hover:text-gray-200"
          }`}
        >
          <span
            className={`w-1.5 h-1.5 rounded-full ${
              fxEnabled
                ? "bg-[#7c3aed] dark:bg-[#a78bfa]"
                : "bg-gray-400 dark:bg-gray-600"
            }`}
          />
          <span>FX {fxEnabled ? "ON" : "OFF"}</span>
        </button>
      )}
      {mountDecorations && <FloatingChatbotButton />}
    </>
  );
}

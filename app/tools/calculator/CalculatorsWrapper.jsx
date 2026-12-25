"use client";

import { Suspense } from "react";
import Calculators from "./Calculators";

export default function CalculatorsWrapper() {
  return (
    <Suspense
      fallback={
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
          <div className="bg-white/85 dark:bg-[#131318]/85 rounded-2xl border border-gray-200/80 dark:border-gray-700/80 p-8 text-sm text-gray-500 dark:text-gray-400 animate-pulse">
            Loading calculators...
          </div>
        </div>
      }
    >
      <Calculators />
    </Suspense>
  );
}

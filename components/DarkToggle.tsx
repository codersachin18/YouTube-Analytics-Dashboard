"use client";
import { useDarkMode } from "@/lib/darkMode";
import { Sun, Moon } from "lucide-react";

export default function DarkToggle() {
  const { dark, toggle } = useDarkMode();

  return (
    <button
      onClick={toggle}
      aria-label="Toggle dark mode"
      className={`relative w-14 h-7 rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-400 ${
        dark
          ? "bg-gradient-to-r from-indigo-600 to-purple-600"
          : "bg-gradient-to-r from-amber-300 to-orange-400"
      }`}
    >
      {/* Track icons */}
      <Sun
        size={11}
        className={`absolute left-1.5 top-1/2 -translate-y-1/2 text-white transition-opacity duration-300 ${
          dark ? "opacity-40" : "opacity-100"
        }`}
      />
      <Moon
        size={11}
        className={`absolute right-1.5 top-1/2 -translate-y-1/2 text-white transition-opacity duration-300 ${
          dark ? "opacity-100" : "opacity-40"
        }`}
      />
      {/* Thumb */}
      <span
        className={`absolute top-0.5 w-6 h-6 bg-white rounded-full shadow-md transition-all duration-300 flex items-center justify-center ${
          dark ? "translate-x-7" : "translate-x-0.5"
        }`}
      >
        {dark ? (
          <Moon size={11} className="text-indigo-600" />
        ) : (
          <Sun size={11} className="text-amber-500" />
        )}
      </span>
    </button>
  );
}

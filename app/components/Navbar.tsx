"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function Navbar() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  return (
    <nav className="bg-white dark:bg-gray-900 shadow-md fixed w-full z-10">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        <h1 className="text-xl font-bold text-gray-900 dark:text-gray-100">Kidist Addisie</h1>
        <div className="flex items-center space-x-6">
          <Link href="#about" className="hover:text-gray-600 dark:hover:text-gray-300">About</Link>
          <Link href="#experience" className="hover:text-gray-600 dark:hover:text-gray-300">Experience</Link>
          <Link href="#skills" className="hover:text-gray-600 dark:hover:text-gray-300">Skills</Link>
          <Link href="#projects" className="hover:text-gray-600 dark:hover:text-gray-300">Projects</Link>
          <Link href="#education" className="hover:text-gray-600 dark:hover:text-gray-300">Education</Link>
          <Link href="#contact" className="hover:text-gray-600 dark:hover:text-gray-300">Contact</Link>

          <button
            onClick={() => setDarkMode(!darkMode)}
            className="bg-gray-200 dark:bg-gray-700 p-2 rounded-md"
            aria-label="Toggle Dark Mode"
          >
            {darkMode ? "🌞" : "🌙"}
          </button>
        </div>
      </div>
    </nav>
  );
}

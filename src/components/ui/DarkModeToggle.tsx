'use client';

import React, { useState, useEffect } from 'react';

export default function DarkModeToggle() {
  const [dark, setDark] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    try {
      const saved = localStorage.getItem('janmitra-dark-mode');
      if (saved !== null) {
        const isDark = saved === 'true';
        setDark(isDark);
        document.documentElement.classList.toggle('dark', isDark);
      } else {
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        setDark(prefersDark);
        document.documentElement.classList.toggle('dark', prefersDark);
      }
    } catch {
      // fallback
    }
  }, []);

  const toggle = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle('dark', next);
    try {
      localStorage.setItem('janmitra-dark-mode', String(next));
    } catch {
      // localStorage unavailable
    }
  };

  if (!mounted) {
    return (
      <button
        className="relative w-10 h-10 rounded-full flex items-center justify-center
                   bg-gray-100 dark:bg-white/10 text-gray-500"
        aria-label="Toggle dark mode"
      >
        <span className="w-5 h-5" />
      </button>
    );
  }

  return (
    <button
      onClick={toggle}
      className="relative w-10 h-10 rounded-full flex items-center justify-center
                 bg-gray-100 hover:bg-gray-200 dark:bg-white/10 dark:hover:bg-white/20
                 text-gray-700 dark:text-yellow-300
                 transition-all duration-300 ease-in-out
                 focus:outline-none focus:ring-2 focus:ring-[#FF6B35] focus:ring-offset-2
                 dark:focus:ring-offset-[#0A0F2C]"
      aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={dark ? 'Switch to light mode' : 'Switch to dark mode'}
    >
      {/* Sun icon */}
      <svg
        className={`absolute w-5 h-5 transition-all duration-500 ease-in-out
                    ${dark ? 'opacity-0 rotate-90 scale-0' : 'opacity-100 rotate-0 scale-100'}`}
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
        />
      </svg>

      {/* Moon icon */}
      <svg
        className={`absolute w-5 h-5 transition-all duration-500 ease-in-out
                    ${dark ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 -rotate-90 scale-0'}`}
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
        />
      </svg>
    </button>
  );
}

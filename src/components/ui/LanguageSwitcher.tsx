'use client';

import React, { useState, useRef, useEffect } from 'react';
import { useLanguage } from '@/lib/LanguageContext';
import { Language, LanguageOption } from '@/lib/types';

const languageOptions: LanguageOption[] = [
  { code: 'en', label: 'English', nativeLabel: 'English', speechCode: 'en-IN' },
  { code: 'hi', label: 'Hindi', nativeLabel: 'हिंदी', speechCode: 'hi-IN' },
  { code: 'te', label: 'Telugu', nativeLabel: 'తెలుగు', speechCode: 'te-IN' },
];

export default function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  // Close on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Close on Escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [open]);

  const handleSelect = (code: Language) => {
    setLanguage(code);
    setOpen(false);
    buttonRef.current?.focus();
  };

  const handleKeyNavigation = (e: React.KeyboardEvent, code: Language) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleSelect(code);
    }
  };

  const currentLang = languageOptions.find((l) => l.code === language);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        ref={buttonRef}
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 px-3 py-2 rounded-lg
                   bg-gray-100 hover:bg-gray-200 dark:bg-white/10 dark:hover:bg-white/20
                   text-gray-700 dark:text-gray-200
                   transition-all duration-200
                   focus:outline-none focus:ring-2 focus:ring-[#FF6B35] focus:ring-offset-2
                   dark:focus:ring-offset-[#0A0F2C]"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label="Select language"
      >
        {/* Globe icon */}
        <svg
          className="w-5 h-5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.5}
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418"
          />
        </svg>
        <span className="text-sm font-medium hidden sm:inline">
          {currentLang?.nativeLabel}
        </span>
        {/* Chevron */}
        <svg
          className={`w-4 h-4 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
          aria-hidden="true"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {/* Dropdown */}
      <div
        className={`absolute right-0 mt-2 w-48 rounded-xl shadow-lg
                    bg-white dark:bg-[#1a1f3d] border border-gray-200 dark:border-white/10
                    transform transition-all duration-200 origin-top-right z-50
                    ${open
                      ? 'opacity-100 scale-100 translate-y-0'
                      : 'opacity-0 scale-95 -translate-y-2 pointer-events-none'
                    }`}
        role="listbox"
        aria-label="Language options"
        tabIndex={-1}
      >
        <div className="py-1">
          {languageOptions.map((option) => (
            <button
              key={option.code}
              onClick={() => handleSelect(option.code)}
              onKeyDown={(e) => handleKeyNavigation(e, option.code)}
              role="option"
              aria-selected={language === option.code}
              className={`w-full text-left px-4 py-3 flex items-center gap-3
                         transition-colors duration-150
                         focus:outline-none focus:bg-[#FF6B35]/10
                         ${language === option.code
                           ? 'bg-[#FF6B35]/10 text-[#FF6B35]'
                           : 'text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-white/5'
                         }`}
            >
              <span className="text-base font-medium">{option.nativeLabel}</span>
              <span className="text-sm text-gray-400 dark:text-gray-500">
                {option.label}
              </span>
              {language === option.code && (
                <svg
                  className="w-4 h-4 ml-auto text-[#FF6B35]"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2.5}
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

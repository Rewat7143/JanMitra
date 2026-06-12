'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useLanguage } from '@/lib/LanguageContext';
import LanguageSwitcher from './LanguageSwitcher';
import DarkModeToggle from './DarkModeToggle';
import { createClient } from '@/lib/supabase/client';
import type { User } from '@supabase/supabase-js';

const navLinks = [
  { href: '/', labelKey: 'nav.home' },
  { href: '/schemes', labelKey: 'nav.schemes' },
  { href: '/eligibility', labelKey: 'nav.eligibility' },
  { href: '/scam-detector', labelKey: 'nav.scamDetector' },
  { href: '/ask', labelKey: 'nav.ask' },
];

// Ashoka Chakra SVG with 24 spokes
function AshokaChakra({ className = '' }: { className?: string }) {
  const spokes = Array.from({ length: 24 });
  return (
    <svg
      className={className}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Outer ring */}
      <circle cx="50" cy="50" r="46" stroke="currentColor" strokeWidth="3" fill="none" />
      {/* Inner ring */}
      <circle cx="50" cy="50" r="12" stroke="currentColor" strokeWidth="2.5" fill="none" />
      {/* Center dot */}
      <circle cx="50" cy="50" r="4" fill="currentColor" />
      {/* 24 Spokes */}
      {spokes.map((_, i) => {
        const angle = (i * 360) / 24;
        const rad = (angle * Math.PI) / 180;
        const x1 = 50 + 12 * Math.cos(rad);
        const y1 = 50 + 12 * Math.sin(rad);
        const x2 = 50 + 44 * Math.cos(rad);
        const y2 = 50 + 44 * Math.sin(rad);
        return (
          <line
            key={i}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        );
      })}
    </svg>
  );
}

export default function Navbar() {
  const { t } = useLanguage();
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const supabase = createClient();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const getUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      setUser(user);
    };
    getUser();

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setUser(session?.user ?? null);
      }
    );

    return () => subscription.unsubscribe();
  }, [supabase.auth]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push('/');
    router.refresh();
  };

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300
                    ${scrolled
                      ? 'bg-white/80 dark:bg-[#0A0F2C]/80 backdrop-blur-xl shadow-lg shadow-black/5 dark:shadow-black/20'
                      : 'bg-white/60 dark:bg-[#0A0F2C]/60 backdrop-blur-md'
                    }`}
        role="navigation"
        aria-label="Main navigation"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link
              href="/"
              className="flex items-center gap-2.5 group focus:outline-none focus:ring-2 focus:ring-[#FF6B35] rounded-lg px-1 -ml-1"
              aria-label="JanMitra - Home"
            >
              <AshokaChakra
                className="w-8 h-8 text-[#FF6B35] group-hover:text-[#138808] transition-colors duration-300"
              />
              <span className="text-xl font-bold bg-gradient-to-r from-[#FF6B35] to-[#138808] bg-clip-text text-transparent">
                JanMitra
              </span>
            </Link>

            {/* Desktop nav links */}
            <div className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`relative px-4 py-2 rounded-lg text-sm font-medium
                               transition-all duration-200
                               focus:outline-none focus:ring-2 focus:ring-[#FF6B35] focus:ring-offset-2
                               dark:focus:ring-offset-[#0A0F2C]
                               ${isActive
                                 ? 'text-[#FF6B35] bg-[#FF6B35]/10'
                                 : 'text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-white/5'
                               }`}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    {t(link.labelKey)}
                    {isActive && (
                      <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-6 h-0.5 bg-[#FF6B35] rounded-full" />
                    )}
                  </Link>
                );
              })}
            </div>

            {/* Desktop right actions */}
            <div className="hidden md:flex items-center gap-2">
              <LanguageSwitcher />
              <DarkModeToggle />
              {user ? (
                <div className="flex items-center gap-2 ml-2 pl-2 border-l border-gray-200 dark:border-white/10">
                  <Link href="/dashboard" className="px-4 py-2 bg-[#138808] hover:bg-[#0e6506] text-white text-sm font-medium rounded-lg transition-colors">
                    {t('nav.dashboard')}
                  </Link>
                  <button onClick={handleLogout} className="px-4 py-2 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-white/5 text-sm font-medium rounded-lg transition-colors">
                    {t('nav.logout')}
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-2 ml-2 pl-2 border-l border-gray-200 dark:border-white/10">
                  <Link href="/login" className="px-4 py-2 text-[#FF6B35] hover:bg-[#FF6B35]/10 text-sm font-medium rounded-lg transition-colors">
                    {t('nav.login')}
                  </Link>
                  <Link href="/signup" className="px-4 py-2 bg-[#FF6B35] hover:bg-[#e55d2b] text-white text-sm font-medium rounded-lg transition-colors">
                    {t('nav.signup')}
                  </Link>
                </div>
              )}
            </div>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden relative w-10 h-10 rounded-lg flex items-center justify-center
                         bg-gray-100 dark:bg-white/10 hover:bg-gray-200 dark:hover:bg-white/20
                         transition-colors duration-200
                         focus:outline-none focus:ring-2 focus:ring-[#FF6B35]"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
            >
              <div className="w-5 h-4 flex flex-col justify-between">
                <span
                  className={`block h-0.5 bg-gray-700 dark:bg-gray-300 rounded-full transition-all duration-300 origin-center
                             ${mobileOpen ? 'rotate-45 translate-y-[7px]' : ''}`}
                />
                <span
                  className={`block h-0.5 bg-gray-700 dark:bg-gray-300 rounded-full transition-all duration-300
                             ${mobileOpen ? 'opacity-0 scale-0' : ''}`}
                />
                <span
                  className={`block h-0.5 bg-gray-700 dark:bg-gray-300 rounded-full transition-all duration-300 origin-center
                             ${mobileOpen ? '-rotate-45 -translate-y-[7px]' : ''}`}
                />
              </div>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile drawer overlay */}
      <div
        className={`fixed inset-0 z-40 md:hidden transition-opacity duration-300
                    ${mobileOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        aria-hidden={!mobileOpen}
      >
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-black/50 backdrop-blur-sm"
          onClick={() => setMobileOpen(false)}
        />

        {/* Drawer */}
        <div
          className={`absolute top-0 right-0 h-full w-72 bg-white dark:bg-[#0d1233]
                      shadow-2xl transform transition-transform duration-300 ease-out
                      ${mobileOpen ? 'translate-x-0' : 'translate-x-full'}`}
        >
          <div className="flex flex-col h-full pt-20 pb-8 px-6">
            {/* Nav links */}
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={`px-4 py-3 rounded-xl text-base font-medium transition-all duration-200
                               ${isActive
                                 ? 'bg-[#FF6B35]/10 text-[#FF6B35] border-l-4 border-[#FF6B35]'
                                 : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-white/5'
                               }`}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    {t(link.labelKey)}
                  </Link>
                );
              })}
            </div>

            {/* Divider */}
            <div className="my-6 h-px bg-gray-200 dark:bg-white/10" />

            {/* Auth Links */}
            <div className="flex flex-col gap-2 mb-6">
              {user ? (
                <>
                  <Link href="/dashboard" onClick={() => setMobileOpen(false)} className="px-4 py-3 bg-[#138808]/10 text-[#138808] text-base font-medium rounded-xl text-center">
                    {t('nav.dashboard')}
                  </Link>
                  <button onClick={() => { handleLogout(); setMobileOpen(false); }} className="px-4 py-3 text-gray-600 dark:text-gray-300 bg-gray-50 dark:bg-white/5 text-base font-medium rounded-xl text-center">
                    {t('nav.logout')}
                  </button>
                </>
              ) : (
                <>
                  <Link href="/login" onClick={() => setMobileOpen(false)} className="px-4 py-3 border border-[#FF6B35] text-[#FF6B35] text-base font-medium rounded-xl text-center">
                    {t('nav.login')}
                  </Link>
                  <Link href="/signup" onClick={() => setMobileOpen(false)} className="px-4 py-3 bg-[#FF6B35] text-white text-base font-medium rounded-xl text-center">
                    {t('nav.signup')}
                  </Link>
                </>
              )}
            </div>

            {/* Language & Dark mode */}
            <div className="flex items-center gap-3">
              <LanguageSwitcher />
              <DarkModeToggle />
            </div>

            {/* Bottom branding */}
            <div className="mt-auto flex items-center gap-2 text-gray-400 dark:text-gray-500">
              <AshokaChakra className="w-5 h-5" />
              <span className="text-sm">JanMitra</span>
            </div>
          </div>
        </div>
      </div>

      {/* Spacer to prevent content from going under fixed navbar */}
      <div className="h-16" />
    </>
  );
}

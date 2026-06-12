"use client";

import { useState, useMemo, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useLanguage } from "@/lib/LanguageContext";
import { schemes } from "@/lib/schemes-data";
import FeaturedSchemes from "@/components/home/FeaturedSchemes";
import CitizenCategories from "@/components/home/CitizenCategories";
import CitizenAlerts from "@/components/home/CitizenAlerts";
import LatestOpportunities from "@/components/home/LatestOpportunities";
import TrustAuthority from "@/components/home/TrustAuthority";
import OnboardingModal from "@/components/ui/OnboardingModal";
import { Search } from "lucide-react";

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [showResults, setShowResults] = useState(false);
  const { language, t } = useLanguage();
  const router = useRouter();

  // Fading Headline Logic
  const [fadeIndex, setFadeIndex] = useState(0);
  const fadeItems = useMemo(() => [
    t('hero.fade1'),
    t('hero.fade2'),
    t('hero.fade3'),
    t('hero.fade4'),
    t('hero.fade5'),
  ], [t]);

  useEffect(() => {
    const timer = setInterval(() => {
      setFadeIndex((prev) => (prev + 1) % fadeItems.length);
    }, 3500);
    return () => clearInterval(timer);
  }, [fadeItems.length]);

  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return [];
    const q = searchQuery.toLowerCase();
    return schemes.filter(s => {
      const name = (s.name[language] || s.name.en).toLowerCase();
      const desc = (s.description[language] || s.description.en).toLowerCase();
      const cat = s.category.toLowerCase();
      return name.includes(q) || desc.includes(q) || cat.includes(q);
    }).slice(0, 6);
  }, [searchQuery, language]);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#0A0F2C]">
      <OnboardingModal />

      {/* SECTION 1: Unified Search & Hero */}
      <div className="relative bg-[#0D1230] pt-16 pb-20 border-b border-white/10 overflow-hidden">
        
        {/* Subtle Ashoka Chakra Watermark */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.04]">
          <svg className="w-[600px] h-[600px] animate-[spin_120s_linear_infinite]" viewBox="0 0 100 100" fill="none" stroke="white" strokeWidth="1">
            <circle cx="50" cy="50" r="48" />
            <circle cx="50" cy="50" r="40" />
            {Array.from({ length: 24 }).map((_, i) => (
              <line key={i} x1="50" y1="50" x2={50 + 40 * Math.cos(i * Math.PI / 12)} y2={50 + 40 * Math.sin(i * Math.PI / 12)} />
            ))}
          </svg>
        </div>

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10">
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            JanMitra
          </h1>
          
          {/* Fading Headline */}
          <div className="h-8 sm:h-10 mb-10 overflow-hidden flex justify-center items-center">
            <p key={fadeIndex} className="text-lg sm:text-xl text-gray-300 max-w-2xl mx-auto animate-[fadeIn_1s_ease-in-out]">
              {fadeItems[fadeIndex]}
            </p>
          </div>

          {/* Search Box */}
          <div className="relative max-w-2xl mx-auto group">
            <div className="flex items-center bg-white dark:bg-[#111640] rounded-xl shadow-lg border border-gray-200 dark:border-white/10 overflow-hidden transition-all duration-300 focus-within:ring-2 focus-within:ring-[#138808]/50 focus-within:border-[#138808] focus-within:shadow-2xl">
              <div className="pl-5 text-gray-400 group-focus-within:text-[#138808] transition-colors">
                <Search size={22} />
              </div>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setShowResults(e.target.value.trim().length > 0);
                }}
                onFocus={() => searchQuery.trim() && setShowResults(true)}
                placeholder={t('hero.searchPlaceholder')}
                className="flex-1 px-4 py-5 text-base sm:text-lg bg-transparent outline-none text-gray-900 dark:text-white placeholder-gray-400"
              />
              <button
                onClick={() => {
                  if (searchQuery.trim()) router.push(`/schemes?q=${encodeURIComponent(searchQuery)}`);
                }}
                className="px-8 py-5 bg-[#138808] hover:bg-[#0f6d06] text-white font-semibold text-base transition-colors"
              >
                {t('schemes.search')}
              </button>
            </div>

            {/* Instant Results Dropdown */}
            {showResults && searchResults.length > 0 && (
              <div className="absolute top-full left-0 right-0 mt-3 bg-white dark:bg-[#111640] rounded-xl shadow-2xl border border-gray-200 dark:border-white/10 z-50 overflow-hidden animate-[fadeIn_0.2s_ease-in-out]">
                {searchResults.map(scheme => (
                  <Link
                    key={scheme.id}
                    href="/schemes"
                    onClick={() => setShowResults(false)}
                    className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 dark:hover:bg-white/5 border-b border-gray-100 dark:border-white/5 last:border-0"
                  >
                    <span className="text-xs font-bold uppercase text-gray-400 bg-gray-100 dark:bg-white/10 px-2 py-0.5 rounded flex-shrink-0">
                      {t(`cat.${scheme.category}`) || scheme.category}
                    </span>
                    <div className="min-w-0 text-left">
                      <div className="text-sm font-semibold text-gray-900 dark:text-white truncate">
                        {scheme.name[language] || scheme.name.en}
                      </div>
                      <div className="text-xs text-gray-500 truncate">
                        {scheme.ministry[language] || scheme.ministry.en}
                      </div>
                    </div>
                  </Link>
                ))}
                <Link
                  href={`/schemes?q=${encodeURIComponent(searchQuery)}`}
                  onClick={() => setShowResults(false)}
                  className="block text-center px-4 py-3 text-sm font-medium text-[#138808] hover:bg-gray-50 dark:hover:bg-white/5"
                >
                  View all results →
                </Link>
              </div>
            )}
          </div>

          {/* Quick Shortcuts */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-6 text-sm">
            <span className="text-gray-500">{t('hero.popular')}</span>
            {['PM Kisan', 'Scholarships', 'Healthcare', 'Housing'].map(term => (
              <button
                key={term}
                onClick={() => { setSearchQuery(term); setShowResults(true); }}
                className="px-4 py-1.5 rounded-full border border-white/20 text-gray-300 hover:bg-white/10 hover:text-white transition-all"
              >
                {term}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* SECTION 2: Citizen Categories */}
      <CitizenCategories />

      {/* SECTION 3: Featured Government Schemes */}
      <FeaturedSchemes />

      {/* SECTION 4: Latest Opportunities */}
      <LatestOpportunities />

      {/* SECTION 5 & 6: Announcements & Scam Alerts */}
      <CitizenAlerts />

      {/* SECTION 7: Government Resources */}
      <GovernmentResources />

      {/* SECTION 8: Trust Authority */}
      <TrustAuthority />
    </div>
  );
}

/** Section 7: Government Resources */
function GovernmentResources() {
  const { t } = useLanguage();
  
  const resources = [
    {
      category: t('govRes.officialPortals'),
      links: [
        { label: 'India.gov.in', url: 'https://www.india.gov.in' },
        { label: 'MyScheme.gov.in', url: 'https://www.myscheme.gov.in' },
        { label: 'Digital India', url: 'https://www.digitalindia.gov.in' },
      ]
    },
    {
      category: t('govRes.appLinks'),
      links: [
        { label: 'PM-KISAN Portal', url: 'https://pmkisan.gov.in' },
        { label: 'National Scholarship Portal', url: 'https://scholarships.gov.in' },
        { label: 'PMAY Application', url: 'https://pmaymis.gov.in' },
      ]
    },
    {
      category: t('govRes.citizenServices'),
      links: [
        { label: 'DigiLocker', url: 'https://www.digilocker.gov.in' },
        { label: 'UMANG App', url: 'https://web.umang.gov.in' },
        { label: 'Cyber Crime Portal', url: 'https://cybercrime.gov.in' },
      ]
    },
    {
      category: t('govRes.ministries'),
      links: [
        { label: 'Ministry of Agriculture', url: 'https://agricoop.nic.in' },
        { label: 'Ministry of Health', url: 'https://www.mohfw.gov.in' },
        { label: 'Ministry of Education', url: 'https://www.education.gov.in' },
      ]
    },
  ];

  return (
    <section className="py-12 bg-white dark:bg-[#0D1230] border-t border-gray-100 dark:border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            {t('govRes.title')}
          </h2>
          <p className="mt-1 text-gray-600 dark:text-gray-400">
            {t('govRes.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {resources.map((group, i) => (
            <div key={i}>
              <h3 className="text-sm font-bold text-gray-900 dark:text-white uppercase tracking-wider mb-3">
                {group.category}
              </h3>
              <ul className="space-y-2.5">
                {group.links.map((link, j) => (
                  <li key={j}>
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-gray-600 dark:text-gray-400 hover:text-[#138808] dark:hover:text-[#138808] transition-colors inline-flex items-center gap-1 group"
                    >
                      {link.label}
                      <svg className="w-3 h-3 opacity-40 group-hover:opacity-100 transition-opacity group-hover:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

'use client';

import React, { useState, useEffect } from 'react';
import { useLanguage } from '@/lib/LanguageContext';
import type { EligibilityMatch, Language } from '@/lib/types';

interface EligibilityResultsProps {
  matches: EligibilityMatch[];
  userName: string;
}

// Animated ring for match percentage
function MatchRing({ percent }: { percent: number }) {
  const [animated, setAnimated] = useState(0);
  const radius = 28;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (animated / 100) * circumference;

  useEffect(() => {
    let start: number;
    const duration = 1000;
    const animate = (ts: number) => {
      if (!start) start = ts;
      const p = Math.min((ts - start) / duration, 1);
      setAnimated(Math.floor((1 - Math.pow(1 - p, 3)) * percent));
      if (p < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [percent]);

  const color = percent >= 90 ? '#138808' : percent >= 75 ? '#FF6B35' : '#FFD700';

  return (
    <div className="relative flex-shrink-0">
      <svg className="w-16 h-16 -rotate-90" viewBox="0 0 64 64" aria-hidden="true">
        <circle cx="32" cy="32" r={radius} fill="none"
          stroke="currentColor" className="text-gray-200 dark:text-white/10" strokeWidth="5" />
        <circle cx="32" cy="32" r={radius} fill="none"
          stroke={color} strokeWidth="5" strokeLinecap="round"
          strokeDasharray={circumference} strokeDashoffset={offset}
          className="transition-all duration-100"
          style={{ filter: `drop-shadow(0 0 4px ${color}40)` }} />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-sm font-bold tabular-nums" style={{ color }}>{animated}%</span>
      </div>
    </div>
  );
}

const CATEGORY_COLORS: Record<string, { bg: string; text: string; border: string }> = {
  agriculture: { bg: 'bg-green-100 dark:bg-green-900/20', text: 'text-green-700 dark:text-green-400', border: 'border-green-200 dark:border-green-800' },
  education: { bg: 'bg-blue-100 dark:bg-blue-900/20', text: 'text-blue-700 dark:text-blue-400', border: 'border-blue-200 dark:border-blue-800' },
  health: { bg: 'bg-rose-100 dark:bg-rose-900/20', text: 'text-rose-700 dark:text-rose-400', border: 'border-rose-200 dark:border-rose-800' },
  housing: { bg: 'bg-amber-100 dark:bg-amber-900/20', text: 'text-amber-700 dark:text-amber-400', border: 'border-amber-200 dark:border-amber-800' },
  employment: { bg: 'bg-indigo-100 dark:bg-indigo-900/20', text: 'text-indigo-700 dark:text-indigo-400', border: 'border-indigo-200 dark:border-indigo-800' },
  women: { bg: 'bg-pink-100 dark:bg-pink-900/20', text: 'text-pink-700 dark:text-pink-400', border: 'border-pink-200 dark:border-pink-800' },
  finance: { bg: 'bg-cyan-100 dark:bg-cyan-900/20', text: 'text-cyan-700 dark:text-cyan-400', border: 'border-cyan-200 dark:border-cyan-800' },
  social: { bg: 'bg-purple-100 dark:bg-purple-900/20', text: 'text-purple-700 dark:text-purple-400', border: 'border-purple-200 dark:border-purple-800' },
  default: { bg: 'bg-gray-100 dark:bg-gray-800', text: 'text-gray-700 dark:text-gray-400', border: 'border-gray-200 dark:border-gray-700' },
};

export default function EligibilityResults({ matches, userName }: EligibilityResultsProps) {
  const { t, language } = useLanguage();
  const [expandedId, setExpandedId] = useState<string | null>(null);

  if (matches.length === 0) {
    return (
      <div className="text-center py-16 animate-fade-in">
        <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-yellow-100 dark:bg-yellow-900/20
                        flex items-center justify-center">
          <span className="text-4xl">😔</span>
        </div>
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
          {t('elig.noResults')}
        </h3>
        <p className="text-gray-500 dark:text-gray-400 max-w-md mx-auto">
          {t('elig.noResultsDesc')}
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-slide-up">
      {/* Summary Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4
                      p-5 rounded-2xl bg-gradient-to-r from-[#138808]/10 to-[#FF6B35]/10
                      border border-[#138808]/20 dark:border-[#138808]/30">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-[#138808]/20 flex items-center justify-center">
            <svg className="w-6 h-6 text-[#138808]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {userName ? `${t('elig.helloUser')}, ${userName}!` : t('elig.resultsReady')}
            </p>
            <p className="text-lg font-bold text-gray-900 dark:text-white">
              {matches.length} {t('elig.schemesFound')}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 text-sm text-[#138808] font-medium">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
          </svg>
          {t('elig.sortedByMatch')}
        </div>
      </div>

      {/* Result Cards */}
      <div className="grid grid-cols-1 gap-4">
        {matches.map((match) => {
          const scheme = match.scheme;
          const cat = CATEGORY_COLORS[scheme.category] || CATEGORY_COLORS.default;
          const name = scheme.name[language] || scheme.name.en;
          const desc = scheme.description[language] || scheme.description.en;
          const benefits = scheme.benefits[language] || scheme.benefits.en;
          const reasons = match.reasons.map((r) => r[language] || r.en);
          const expanded = expandedId === scheme.id;

          return (
            <div
              key={scheme.id}
              className="group rounded-2xl overflow-hidden border border-gray-200 dark:border-white/10
                         bg-white/80 dark:bg-[#111640]/80 backdrop-blur-sm
                         hover:border-[#FF6B35]/30 dark:hover:border-[#FF6B35]/30
                         shadow-sm hover:shadow-lg transition-all duration-300"
            >
              <div className="p-5 sm:p-6">
                {/* Top row: Ring + Scheme Info */}
                <div className="flex gap-4 sm:gap-5">
                  <MatchRing percent={match.matchPercent} />
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-1.5">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold
                                        border ${cat.bg} ${cat.text} ${cat.border}`}>
                        {scheme.category}
                      </span>
                      <span className="text-[11px] text-gray-500 dark:text-gray-400">
                        {scheme.ministry[language] || scheme.ministry.en}
                      </span>
                    </div>
                    <h3 className="text-base sm:text-lg font-bold text-gray-900 dark:text-white leading-snug mb-1">
                      {name}
                    </h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-2">{desc}</p>
                  </div>
                </div>

                {/* Why You Qualify */}
                <div className="mt-4 space-y-2">
                  <h4 className="text-xs font-semibold text-[#138808] uppercase tracking-wider flex items-center gap-1.5">
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    {t('elig.whyQualify')}
                  </h4>
                  <ul className="space-y-1.5">
                    {reasons.slice(0, expanded ? undefined : 2).map((reason, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-300">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#138808] mt-1.5 flex-shrink-0" />
                        {reason}
                      </li>
                    ))}
                  </ul>
                  {reasons.length > 2 && (
                    <button
                      onClick={() => setExpandedId(expanded ? null : scheme.id)}
                      className="text-xs text-[#FF6B35] hover:text-[#e55d2b] font-medium transition-colors"
                    >
                      {expanded ? t('elig.showLess') : `+${reasons.length - 2} ${t('elig.moreReasons')}`}
                    </button>
                  )}
                </div>

                {/* Key Benefits */}
                <div className="mt-4 pt-4 border-t border-gray-100 dark:border-white/5">
                  <h4 className="text-xs font-semibold text-[#FF6B35] uppercase tracking-wider mb-2 flex items-center gap-1.5">
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {t('elig.keyBenefits')}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {benefits.slice(0, 3).map((b, i) => (
                      <span key={i} className="inline-flex items-center gap-1 px-3 py-1 rounded-lg text-xs font-medium
                                               bg-gray-50 dark:bg-white/5 text-gray-700 dark:text-gray-300
                                               border border-gray-200 dark:border-white/10">
                        <svg className="w-3 h-3 text-[#138808] flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                        {b}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Apply Button */}
                <div className="mt-4">
                  <a
                    href={scheme.applicationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#138808]
                               hover:text-[#0e6506] transition-colors duration-200
                               focus:outline-none focus:underline"
                    aria-label={`${t('scheme.apply')} - ${name}`}
                  >
                    {t('scheme.apply')}
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

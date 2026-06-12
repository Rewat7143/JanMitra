'use client';

import React, { useState } from 'react';
import { useLanguage } from '@/lib/LanguageContext';
import { Scheme } from '@/lib/types';
import BookmarkButton from './BookmarkButton';

const CATEGORY_COLORS: Record<string, { bg: string; text: string; border: string; accent: string }> = {
  agriculture: { bg: 'bg-green-50 dark:bg-green-900/20', text: 'text-green-700 dark:text-green-400', border: 'border-green-200 dark:border-green-800', accent: '#16a34a' },
  education: { bg: 'bg-blue-50 dark:bg-blue-900/20', text: 'text-blue-700 dark:text-blue-400', border: 'border-blue-200 dark:border-blue-800', accent: '#2563eb' },
  health: { bg: 'bg-red-50 dark:bg-red-900/20', text: 'text-red-700 dark:text-red-400', border: 'border-red-200 dark:border-red-800', accent: '#dc2626' },
  housing: { bg: 'bg-amber-50 dark:bg-amber-900/20', text: 'text-amber-700 dark:text-amber-400', border: 'border-amber-200 dark:border-amber-800', accent: '#d97706' },
  employment: { bg: 'bg-purple-50 dark:bg-purple-900/20', text: 'text-purple-700 dark:text-purple-400', border: 'border-purple-200 dark:border-purple-800', accent: '#7c3aed' },
  finance: { bg: 'bg-emerald-50 dark:bg-emerald-900/20', text: 'text-emerald-700 dark:text-emerald-400', border: 'border-emerald-200 dark:border-emerald-800', accent: '#059669' },
  women: { bg: 'bg-pink-50 dark:bg-pink-900/20', text: 'text-pink-700 dark:text-pink-400', border: 'border-pink-200 dark:border-pink-800', accent: '#db2777' },
  social: { bg: 'bg-indigo-50 dark:bg-indigo-900/20', text: 'text-indigo-700 dark:text-indigo-400', border: 'border-indigo-200 dark:border-indigo-800', accent: '#4f46e5' },
};

interface SchemeCardProps {
  scheme: Scheme;
}

export default function SchemeCard({ scheme }: SchemeCardProps) {
  const { language, t } = useLanguage();
  const [showDetails, setShowDetails] = useState(false);

  const catStyle = CATEGORY_COLORS[scheme.category] || CATEGORY_COLORS.social;
  const name = scheme.name[language] || scheme.name.en;
  const description = scheme.description[language] || scheme.description.en;
  const benefits = scheme.benefits[language] || scheme.benefits.en;
  const documents = scheme.documents[language] || scheme.documents.en;
  const ministry = scheme.ministry[language] || scheme.ministry.en;

  // Build eligibility summary
  const eligParts: string[] = [];
  const e = scheme.eligibility;
  if (e.minAge !== undefined || e.maxAge !== undefined) {
    const ageStr = e.minAge && e.maxAge ? `${e.minAge}–${e.maxAge} yrs` : e.minAge ? `${e.minAge}+ yrs` : `Up to ${e.maxAge} yrs`;
    eligParts.push(ageStr);
  }
  if (e.gender && e.gender !== 'all') eligParts.push(e.gender === 'female' ? 'Women' : 'Men');
  if (e.maxIncome) eligParts.push(`Income ≤₹${(e.maxIncome / 100000).toFixed(1)}L`);
  if (e.occupations?.length) eligParts.push(e.occupations.map(o => o.charAt(0).toUpperCase() + o.slice(1)).join(', '));
  if (e.states?.length) eligParts.push(e.states.slice(0, 2).join(', ') + (e.states.length > 2 ? ` +${e.states.length - 2}` : ''));
  const eligibilitySummary = eligParts.length > 0 ? eligParts.join(' · ') : 'All citizens eligible';

  return (
    <article className="bg-white dark:bg-[#111640] rounded-xl border border-gray-200 dark:border-white/10 overflow-hidden shadow-sm hover:shadow-md transition-shadow">
      
      {/* Scheme Banner Image */}
      {scheme.imageUrl && (
        <div className="relative w-full aspect-[21/9] bg-gray-100 dark:bg-gray-900 overflow-hidden">
          <img
            src={scheme.imageUrl}
            alt={name}
            className="w-full h-full object-cover"
            loading="lazy"
          />
          {/* Category badge over image */}
          <span className={`absolute top-3 left-3 px-2.5 py-1 rounded text-xs font-bold uppercase tracking-wide ${catStyle.bg} ${catStyle.text} border ${catStyle.border} backdrop-blur-sm`}>
            {scheme.category}
          </span>
          {/* Bookmark over image */}
          <div className="absolute top-3 right-3 z-10">
            <BookmarkButton schemeId={scheme.id} />
          </div>
          {/* Image attribution */}
          {scheme.imageSource && (
            <a
              href={scheme.imageSource.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute bottom-1.5 right-2 text-[10px] text-white/60 hover:text-white/90 transition-colors bg-black/30 px-1.5 py-0.5 rounded"
            >
              📷 {scheme.imageSource.sourceName}
            </a>
          )}
        </div>
      )}

      <div className="p-5 space-y-3">
        {/* Ministry */}
        <div className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
          {ministry}
        </div>

        {/* Scheme Name */}
        <h3 className="text-lg font-bold text-gray-900 dark:text-white leading-snug">
          {name}
        </h3>

        {/* Description */}
        <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed line-clamp-2">
          {description}
        </p>

        {/* Key Benefit highlight */}
        <div className="flex items-start gap-2 bg-green-50 dark:bg-green-900/10 border border-green-100 dark:border-green-900/30 rounded-lg p-3">
          <svg className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
          <span className="text-sm font-medium text-green-800 dark:text-green-300">{benefits[0]}</span>
        </div>

        {/* Eligibility Summary */}
        <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
          <svg className="w-4 h-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
          <span>{eligibilitySummary}</span>
        </div>

        {/* Expand/Collapse Details */}
        <button
          onClick={() => setShowDetails(!showDetails)}
          className="flex items-center justify-between w-full text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white bg-gray-50 dark:bg-white/5 px-4 py-2.5 rounded-lg border border-gray-100 dark:border-white/10 transition-colors"
          aria-expanded={showDetails}
        >
          <span>{showDetails ? 'Hide Details' : 'View Full Details'}</span>
          <svg className={`w-4 h-4 transition-transform ${showDetails ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </button>

        {/* Expandable Details */}
        {showDetails && (
          <div className="space-y-4 pt-2 border-t border-gray-100 dark:border-white/10 animate-fade-in">
            {/* All Benefits */}
            {benefits.length > 1 && (
              <div>
                <h4 className="text-sm font-semibold text-gray-800 dark:text-gray-200 mb-2">Benefits</h4>
                <ul className="space-y-1.5">
                  {benefits.map((benefit, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-400">
                      <span className="text-green-600 mt-0.5 flex-shrink-0">✓</span>
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Required Documents */}
            <div>
              <h4 className="text-sm font-semibold text-gray-800 dark:text-gray-200 mb-2">Required Documents</h4>
              <ul className="space-y-1.5">
                {documents.map((doc, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-400">
                    <svg className="w-4 h-4 text-amber-500 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Application Info Grid */}
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-gray-50 dark:bg-white/5 p-3 rounded-lg">
                <div className="text-xs text-gray-500 mb-0.5">Estimated Time</div>
                <div className="text-sm font-semibold text-gray-900 dark:text-white">{scheme.estimatedTime || '15–30 min'}</div>
              </div>
              <div className="bg-gray-50 dark:bg-white/5 p-3 rounded-lg">
                <div className="text-xs text-gray-500 mb-0.5">Difficulty</div>
                <div className="text-sm font-semibold text-gray-900 dark:text-white">{scheme.difficultyLevel || 'Easy'}</div>
              </div>
            </div>

            {/* Application Steps */}
            {scheme.applicationSteps && (
              <div>
                <h4 className="text-sm font-semibold text-gray-800 dark:text-gray-200 mb-2">How to Apply</h4>
                <ol className="space-y-2 ml-1">
                  {(scheme.applicationSteps[language] || scheme.applicationSteps.en).map((step, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-gray-600 dark:text-gray-400">
                      <span className="w-5 h-5 rounded-full bg-[#138808] text-white text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5">{i + 1}</span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            )}

            {/* Official Resources */}
            <div className="bg-blue-50 dark:bg-blue-900/10 border border-blue-100 dark:border-blue-900/30 rounded-lg p-3 space-y-2">
              <h4 className="text-sm font-semibold text-blue-900 dark:text-blue-300 flex items-center gap-1.5">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                </svg>
                Official Resources
              </h4>
              <div className="text-xs text-blue-700 dark:text-blue-400">
                Source: {scheme.source || ministry}
              </div>
              {scheme.officialUrl && (
                <a href={scheme.officialUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-sm font-medium text-blue-700 dark:text-blue-400 hover:underline">
                  Visit Official Website
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
                </a>
              )}
            </div>
          </div>
        )}

        {/* Apply Button */}
        {scheme.applicationUrl && (
          <a
            href={scheme.applicationUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 w-full py-3 bg-[#138808] hover:bg-[#0f6d06] text-white font-semibold rounded-lg transition-colors text-sm"
          >
            Apply on Official Portal
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </a>
        )}
      </div>
    </article>
  );
}

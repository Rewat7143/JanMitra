'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { useLanguage } from '@/lib/LanguageContext';
import type { ScamResult, Language } from '@/lib/types';

interface ScamResultCardProps {
  result: ScamResult;
  lang: Language;
}

function getScoreColor(score: number) {
  if (score <= 30) {
    return {
      stroke: '#138808',
      bg: 'bg-green-50 dark:bg-green-900/10',
      text: 'text-green-700 dark:text-green-400',
      glow: 'shadow-green-500/20',
    };
  }
  if (score <= 60) {
    return {
      stroke: '#FFD700',
      bg: 'bg-yellow-50 dark:bg-yellow-900/10',
      text: 'text-yellow-700 dark:text-yellow-400',
      glow: 'shadow-yellow-500/20',
    };
  }
  return {
    stroke: '#EF4444',
    bg: 'bg-red-50 dark:bg-red-900/10',
    text: 'text-red-700 dark:text-red-400',
    glow: 'shadow-red-500/20',
  };
}

const RISK_LABELS: Record<string, { en: string; hi: string; te: string }> = {
  safe: { en: 'Safe', hi: 'सुरक्षित', te: 'సురక్షితం' },
  suspicious: { en: 'Suspicious', hi: 'संदिग्ध', te: 'అనుమానాస్పదం' },
  dangerous: { en: 'Dangerous', hi: 'खतरनाक', te: 'ప్రమాదకరం' },
};

function ThreatMeter({ score }: { score: number }) {
  const [animatedScore, setAnimatedScore] = useState(0);
  const colors = getScoreColor(score);
  const radius = 70;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (animatedScore / 100) * circumference;

  useEffect(() => {
    let startTime: number;
    const duration = 1500;
    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setAnimatedScore(Math.floor(eased * score));
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [score]);

  return (
    <div className="relative inline-flex items-center justify-center">
      <svg className="w-48 h-48 -rotate-90" viewBox="0 0 200 200" aria-hidden="true">
        <circle cx="100" cy="100" r={radius} fill="none" stroke="currentColor"
          className="text-gray-200 dark:text-white/10" strokeWidth="12" />
        <circle cx="100" cy="100" r={radius} fill="none" stroke={colors.stroke}
          strokeWidth="12" strokeLinecap="round"
          strokeDasharray={circumference} strokeDashoffset={strokeDashoffset}
          className="transition-all duration-100 ease-out"
          style={{ filter: `drop-shadow(0 0 8px ${colors.stroke}40)` }} />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-5xl font-extrabold tabular-nums" style={{ color: colors.stroke }}>
          {animatedScore}
        </span>
        <span className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider mt-1">
          /100
        </span>
      </div>
    </div>
  );
}

export default function ScamResultCard({ result, lang }: ScamResultCardProps) {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);

  const colors = getScoreColor(result.score);
  const riskLabel = RISK_LABELS[result.riskLevel]?.[lang] || RISK_LABELS[result.riskLevel]?.en || result.riskLevel;
  const indicatorTexts = result.indicators.map((ind) => ind[lang] || ind.en);
  const recommendationTexts = result.recommendations.map((rec) => rec[lang] || rec.en);

  const handleShare = useCallback(async () => {
    const shareText = `⚠️ Scam Alert! Threat Score: ${result.score}/100 (${riskLabel})\n\n${indicatorTexts.join('\n')}\n\nChecked with JanMitra`;
    if (navigator.share) {
      try {
        await navigator.share({ title: 'JanMitra - Scam Alert', text: shareText });
        return;
      } catch { /* fallback */ }
    }
    try {
      await navigator.clipboard.writeText(shareText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch { /* unable to copy */ }
  }, [result.score, riskLabel, indicatorTexts]);

  return (
    <div className={`rounded-2xl overflow-hidden border ${colors.bg} border-gray-200 dark:border-white/10 shadow-xl ${colors.glow} transition-all duration-300`}>
      <div className="p-6 md:p-8 space-y-8">
        {/* Threat Meter */}
        <div className="flex flex-col items-center space-y-4">
          <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
            {t('scam.threatLevel')}
          </h3>
          <ThreatMeter score={result.score} />
          <span className={`inline-flex items-center px-4 py-1.5 rounded-full text-sm font-bold uppercase tracking-wider ${colors.text}
            border ${result.score <= 30 ? 'border-green-300 dark:border-green-800' : result.score <= 60 ? 'border-yellow-300 dark:border-yellow-800' : 'border-red-300 dark:border-red-800'}`}>
            {riskLabel}
          </span>
        </div>

        {/* Suspicious Indicators */}
        {indicatorTexts.length > 0 && (
          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-gray-800 dark:text-gray-200 flex items-center gap-2">
              <svg className="w-5 h-5 text-[#FF6B35]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
              </svg>
              {t('scam.indicators')}
            </h4>
            <ul className="space-y-2">
              {indicatorTexts.map((indicator, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm text-gray-700 dark:text-gray-300 bg-white/60 dark:bg-white/5 rounded-xl px-4 py-3 border border-gray-200/50 dark:border-white/5">
                  <svg className="w-4 h-4 text-[#FF6B35] mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
                  </svg>
                  <span>{indicator}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Safety Recommendations */}
        {recommendationTexts.length > 0 && (
          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-gray-800 dark:text-gray-200 flex items-center gap-2">
              <svg className="w-5 h-5 text-[#138808]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
              {t('scam.recommendations')}
            </h4>
            <ul className="space-y-2">
              {recommendationTexts.map((rec, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm text-gray-700 dark:text-gray-300 bg-white/60 dark:bg-white/5 rounded-xl px-4 py-3 border border-gray-200/50 dark:border-white/5">
                  <svg className="w-4 h-4 text-[#138808] mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  <span>{rec}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Share button */}
        <button
          onClick={handleShare}
          className="w-full inline-flex items-center justify-center gap-2 px-5 py-3
            bg-gray-100 hover:bg-gray-200 dark:bg-white/5 dark:hover:bg-white/10
            text-gray-700 dark:text-gray-300 font-medium rounded-xl
            border border-gray-300 dark:border-white/10 transition-all duration-200
            focus:outline-none focus:ring-2 focus:ring-[#FF6B35] focus:ring-offset-2
            dark:focus:ring-offset-[#0A0F2C]"
          aria-label={t('scam.share')}
        >
          {copied ? (
            <>
              <svg className="w-5 h-5 text-[#138808]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
              {t('scam.copied')}
            </>
          ) : (
            <>
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
              </svg>
              {t('scam.share')}
            </>
          )}
        </button>
      </div>
    </div>
  );
}

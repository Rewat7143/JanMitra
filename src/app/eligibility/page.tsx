"use client";

import { useState, useCallback } from "react";
import { useLanguage } from "@/lib/LanguageContext";
import EligibilityForm from "@/components/eligibility/EligibilityForm";
import EligibilityResults from "@/components/eligibility/EligibilityResults";
import { checkEligibility } from "@/lib/eligibility-checker";
import { schemes } from "@/lib/schemes-data";
import type { EligibilityProfile, EligibilityMatch } from "@/lib/types";

export default function EligibilityPage() {
  const { t } = useLanguage();
  const [results, setResults] = useState<EligibilityMatch[]>([]);
  const [userName, setUserName] = useState("");
  const [loading, setLoading] = useState(false);
  const [checked, setChecked] = useState(false);

  const handleSubmit = useCallback((profile: EligibilityProfile) => {
    setLoading(true);
    setChecked(true);
    setUserName(profile.name);

    // Simulate processing for UX
    setTimeout(() => {
      const matches = checkEligibility(profile, schemes);
      setResults(matches);
      setLoading(false);

      // Scroll to results
      setTimeout(() => {
        document.getElementById("eligibility-results")?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }, 100);
    }, 1200);
  }, []);

  return (
    <div className="min-h-screen pt-24 pb-16">
      {/* Page Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10">
        <div className="text-center mb-8 animate-slide-up">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#138808]/10 text-[#138808] text-sm font-medium mb-4">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            {t('elig.badge')}
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-text-primary mb-4">
            {t('elig.title')}
          </h1>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            {t('elig.subtitle')}
          </p>
        </div>
      </div>

      {/* Form */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <EligibilityForm onSubmit={handleSubmit} loading={loading} />
      </div>

      {/* Results */}
      <div id="eligibility-results" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {checked && (
          <div className="animate-slide-up">
            {loading ? (
              <div className="flex flex-col items-center justify-center py-16">
                <div className="relative w-20 h-20 mb-6">
                  <div className="absolute inset-0 rounded-full border-4 border-gray-200 dark:border-white/10" />
                  <div className="absolute inset-0 rounded-full border-4 border-[#138808] border-t-transparent animate-spin" />
                  <div className="absolute inset-2 rounded-full border-4 border-[#FF6B35] border-b-transparent animate-spin"
                    style={{ animationDirection: 'reverse', animationDuration: '1.5s' }} />
                </div>
                <p className="text-text-secondary font-medium">{t('elig.analyzing')}</p>
                <p className="text-text-muted text-sm mt-1">{t('elig.analyzingSubtext')}</p>
              </div>
            ) : (
              <EligibilityResults matches={results} userName={userName} />
            )}
          </div>
        )}
      </div>

      {/* How It Works (pre-search) */}
      {!checked && (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 animate-fade-in">
          <h2 className="text-xl font-bold text-text-primary mb-6 text-center">
            {t('elig.howItWorks')}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { step: '1', icon: '📝', key: 'elig.step1' },
              { step: '2', icon: '🤖', key: 'elig.step2' },
              { step: '3', icon: '✅', key: 'elig.step3' },
            ].map((s) => (
              <div
                key={s.step}
                className="relative flex flex-col items-center text-center p-6 rounded-2xl
                           bg-white/80 dark:bg-[#111640]/80 backdrop-blur-sm
                           border border-gray-200 dark:border-white/10
                           hover:border-[#FF6B35]/30 dark:hover:border-[#FF6B35]/30
                           shadow-sm hover:shadow-md transition-all duration-300"
              >
                <div className="absolute -top-3 left-4 w-7 h-7 rounded-full bg-[#FF6B35] text-white
                                text-xs font-bold flex items-center justify-center shadow-lg">
                  {s.step}
                </div>
                <span className="text-3xl mb-3">{s.icon}</span>
                <p className="text-sm text-gray-600 dark:text-gray-300">{t(s.key)}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

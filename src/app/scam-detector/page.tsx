"use client";

import { useState } from "react";
import { useLanguage } from "@/lib/LanguageContext";
import ScamInputForm from "@/components/scam/ScamInputForm";
import ScamResultCard from "@/components/scam/ScamResultCard";
import { analyzeScam } from "@/lib/scam-analyzer";
import type { ScamResult } from "@/lib/types";
import { createClient } from "@/lib/supabase/client";

export default function ScamDetectorPage() {
  const { t, language } = useLanguage();
  const [result, setResult] = useState<ScamResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [analyzed, setAnalyzed] = useState(false);

  const handleAnalyze = (message: string) => {
    setLoading(true);
    setAnalyzed(true);

    // Simulate analysis time for UX
    setTimeout(async () => {
      const analysisResult = analyzeScam(message);
      setResult(analysisResult);
      setLoading(false);

      // Log to history if user is logged in
      const supabase = createClient();
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        await supabase.from('search_history').insert({
          user_id: user.id,
          query: { type: 'scam_check', text: message, result: analysisResult.riskLevel }
        });
      }
    }, 1500);
  };

  return (
    <div className="min-h-screen pt-24 pb-16">
      {/* Page Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10">
        <div className="text-center mb-8 animate-slide-up">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-500/10 text-red-500 dark:text-red-400 text-sm font-medium mb-4">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
            {t('scamPageBadge')}
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-text-primary mb-4">
            {t('scamPageTitle')}
          </h1>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            {t('scamPageSubtitle')}
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Input Form */}
        <div className="mb-12">
          <ScamInputForm onAnalyze={handleAnalyze} />
        </div>

        {/* Results */}
        {analyzed && (
          <div className="animate-slide-up">
            {loading ? (
              <div className="flex flex-col items-center justify-center py-16">
                <div className="relative w-20 h-20 mb-6">
                  <div className="absolute inset-0 rounded-full border-4 border-border"></div>
                  <div className="absolute inset-0 rounded-full border-4 border-saffron border-t-transparent animate-spin"></div>
                  <div className="absolute inset-2 rounded-full border-4 border-india-green border-b-transparent animate-spin" style={{ animationDirection: 'reverse', animationDuration: '1.5s' }}></div>
                </div>
                <p className="text-text-secondary font-medium">{t('analyzing')}</p>
                <p className="text-text-muted text-sm mt-1">{t('analyzingSubtext')}</p>
              </div>
            ) : result ? (
              <ScamResultCard result={result} lang={language} />
            ) : null}
          </div>
        )}

        {/* Tips Section */}
        {!analyzed && (
          <div className="mt-12 animate-fade-in">
            <h2 className="text-xl font-bold text-text-primary mb-6 text-center">
              {t('scamTipsTitle')}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { icon: '🔒', key: 'scamTip1' },
                { icon: '📱', key: 'scamTip2' },
                { icon: '💳', key: 'scamTip3' },
                { icon: '🔗', key: 'scamTip4' },
              ].map((tip, i) => (
                <div
                  key={i}
                  className="flex gap-4 p-4 rounded-xl bg-surface border border-border card-hover"
                >
                  <span className="text-2xl flex-shrink-0">{tip.icon}</span>
                  <p className="text-sm text-text-secondary">{t(tip.key)}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

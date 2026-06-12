'use client';

import React, { useState, useCallback } from 'react';
import { useLanguage } from '@/lib/LanguageContext';
import VoiceInput from '@/components/ui/VoiceInput';

const SAMPLE_SCAM_MESSAGES = [
  'Dear customer, your SBI account has been blocked due to KYC not updated. Please click on this link to update your KYC immediately: http://sbi-kyc-update.xyz/verify',
  'Congratulations! You have won ₹25,00,000 in the Reliance Jio Lucky Draw! To claim your prize, share your bank details and Aadhaar number. Call +91-9876543210 now!',
  'URGENT: Your PAN card is going to be deactivated. Submit your details at http://pan-update-gov.in within 24 hours to avoid penalty.',
];

interface ScamInputFormProps {
  onAnalyze: (message: string) => void;
}

export default function ScamInputForm({ onAnalyze }: ScamInputFormProps) {
  const { t } = useLanguage();
  const [message, setMessage] = useState('');
  const [url, setUrl] = useState('');

  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      const fullMessage = url ? `${message}\n\nURL: ${url}` : message;
      if (fullMessage.trim()) {
        onAnalyze(fullMessage.trim());
      }
    },
    [message, url, onAnalyze]
  );

  const handleVoiceResult = useCallback((text: string) => {
    setMessage((prev) => (prev ? `${prev} ${text}` : text));
  }, []);

  const handleExample = (example: string) => {
    setMessage(example);
    setUrl('');
  };

  const charCount = message.length;

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Textarea */}
      <div className="space-y-2">
        <div className="relative">
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder={t('scam.placeholder')}
            rows={6}
            className="w-full px-5 py-4 rounded-2xl resize-none
                       bg-white dark:bg-white/5
                       border border-gray-300 dark:border-white/10
                       text-gray-900 dark:text-white
                       placeholder-gray-400 dark:placeholder-gray-500
                       focus:outline-none focus:ring-2 focus:ring-[#FF6B35] focus:border-transparent
                       transition-all duration-200 text-sm leading-relaxed"
            aria-label={t('scam.placeholder')}
          />
          {/* Voice input overlay */}
          <div className="absolute bottom-3 right-3">
            <VoiceInput onResult={handleVoiceResult} />
          </div>
        </div>

        {/* Character count */}
        <div className="flex justify-end">
          <span className="text-xs text-gray-400 dark:text-gray-500">
            {charCount} {t('scam.charCount')}
          </span>
        </div>
      </div>

      {/* URL input */}
      <div>
        <div className="relative">
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
            </svg>
          </div>
          <input
            type="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder={t('scam.urlPlaceholder')}
            className="w-full pl-10 pr-4 py-3 rounded-xl
                       bg-white dark:bg-white/5
                       border border-gray-300 dark:border-white/10
                       text-gray-900 dark:text-white
                       placeholder-gray-400 dark:placeholder-gray-500
                       focus:outline-none focus:ring-2 focus:ring-[#FF6B35] focus:border-transparent
                       transition-all duration-200 text-sm"
            aria-label={t('scam.urlPlaceholder')}
          />
        </div>
      </div>

      {/* Example buttons */}
      <div className="space-y-2">
        <p className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
          {t('scam.examples')}
        </p>
        <div className="flex flex-wrap gap-2">
          {SAMPLE_SCAM_MESSAGES.map((example, i) => (
            <button
              key={i}
              type="button"
              onClick={() => handleExample(example)}
              className="text-xs px-3 py-1.5 rounded-lg
                         bg-gray-100 hover:bg-gray-200 dark:bg-white/5 dark:hover:bg-white/10
                         text-gray-600 dark:text-gray-400
                         border border-gray-200 dark:border-white/10
                         transition-colors duration-200
                         focus:outline-none focus:ring-2 focus:ring-[#FF6B35]
                         truncate max-w-[200px]"
            >
              {example.slice(0, 40)}...
            </button>
          ))}
        </div>
      </div>

      {/* Analyze button */}
      <button
        type="submit"
        disabled={!message.trim()}
        className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5
                   bg-gradient-to-r from-[#FF6B35] to-[#ff8c5a] hover:from-[#e55d2b] hover:to-[#FF6B35]
                   disabled:from-gray-300 disabled:to-gray-400 disabled:dark:from-gray-700 disabled:dark:to-gray-600
                   disabled:cursor-not-allowed disabled:shadow-none
                   text-white font-semibold rounded-xl text-base
                   shadow-lg shadow-[#FF6B35]/20 hover:shadow-xl hover:shadow-[#FF6B35]/30
                   transition-all duration-300 transform hover:-translate-y-0.5 disabled:translate-y-0
                   focus:outline-none focus:ring-2 focus:ring-[#FF6B35] focus:ring-offset-2
                   dark:focus:ring-offset-[#0A0F2C]"
      >
        {/* Shield icon */}
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
        {t('scam.analyze')}
      </button>
    </form>
  );
}

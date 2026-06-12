"use client";

import React from 'react';
import { schemes } from '@/lib/schemes-data';
import { useLanguage } from '@/lib/LanguageContext';

export default function TrustAuthority() {
  const totalSchemes = schemes.length;
  const { t } = useLanguage();

  return (
    <section className="bg-[#0D1230] py-10 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">

          <div className="text-white max-w-md">
            <h2 className="text-xl font-bold mb-2">{t('trust.title')}</h2>
            <p className="text-gray-400 text-sm leading-relaxed">
              {t('trust.subtitle')}
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 w-full md:w-auto">
            <div className="text-center group">
              <div className="text-2xl font-bold text-white group-hover:text-[#138808] transition-colors">{totalSchemes}+</div>
              <div className="text-xs text-gray-400 mt-0.5">{t('trust.stat1')}</div>
            </div>
            <div className="text-center group">
              <div className="text-2xl font-bold text-white group-hover:text-[#138808] transition-colors">28</div>
              <div className="text-xs text-gray-400 mt-0.5">States Covered</div>
            </div>
            <div className="text-center group">
              <div className="text-2xl font-bold text-white group-hover:text-[#138808] transition-colors">3</div>
              <div className="text-xs text-gray-400 mt-0.5">{t('trust.stat2')}</div>
            </div>
            <div className="text-center group">
              <div className="text-2xl font-bold text-white group-hover:text-[#138808] transition-colors">100%</div>
              <div className="text-xs text-gray-400 mt-0.5">Official Sources</div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

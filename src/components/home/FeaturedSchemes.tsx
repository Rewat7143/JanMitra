import React from 'react';
import Link from 'next/link';
import { useLanguage } from '@/lib/LanguageContext';
import { schemes } from '@/lib/schemes-data';

export default function FeaturedSchemes() {
  const { language, t } = useLanguage();

  const featuredIds = ['pm-kisan', 'ayushman-bharat', 'pm-awas-yojana', 'pm-vishwakarma', 'startup-india', 'national-scholarship'];
  const featured = schemes.filter(s => featuredIds.includes(s.id));

  return (
    <section className="py-12 bg-white dark:bg-[#0D1230]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            {t('feat.title')}
          </h2>
          <p className="mt-1 text-gray-600 dark:text-gray-400">
            {t('feat.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map(scheme => {
            const name = scheme.name[language] || scheme.name.en;
            const desc = scheme.description[language] || scheme.description.en;
            const benefit = (scheme.benefits[language] || scheme.benefits.en)[0];

            return (
              <div
                key={scheme.id}
                className="bg-white dark:bg-[#111640] border border-gray-200 dark:border-white/10 rounded-xl overflow-hidden hover:-translate-y-1 hover:shadow-lg transition-all duration-300"
              >
                {/* Scheme Image */}
                {scheme.imageUrl && (
                  <div className="relative w-full aspect-[16/9] bg-gray-100 dark:bg-gray-900">
                    <img
                      src={scheme.imageUrl}
                      alt={name}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                    {scheme.imageSource && (
                      <span className="absolute bottom-1 right-1.5 text-[9px] text-white/50 bg-black/30 px-1 py-0.5 rounded">
                        📷 {scheme.imageSource.sourceName}
                      </span>
                    )}
                  </div>
                )}

                <div className="p-5 space-y-3">
                  <div className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    {scheme.ministry[language] || scheme.ministry.en}
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                    {name}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
                    {desc}
                  </p>

                  {/* Key Benefit */}
                  <div className="flex items-start gap-2 text-sm">
                    <span className="text-green-600 font-bold mt-0.5">✓</span>
                    <span className="text-gray-700 dark:text-gray-300 font-medium">{benefit}</span>
                  </div>

                  <Link
                    href="/schemes"
                    className="inline-flex items-center text-sm font-semibold text-[#138808] hover:text-[#0f6d06] transition-colors"
                  >
                    {t('feat.viewAll')}
                    <svg className="ml-1 w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

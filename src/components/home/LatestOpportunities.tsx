"use client";

import React from 'react';
import Link from 'next/link';
import { useLanguage } from '@/lib/LanguageContext';
import { Bell, Calendar, GraduationCap, AlertCircle } from 'lucide-react';

export default function LatestOpportunities() {
  const { t } = useLanguage();

  const updates = [
    {
      label: t('update.newScheme'),
      desc: 'PM Vishwakarma Yojana launched for artisans and craftspeople.',
      icon: <Bell size={24} />,
      color: 'text-blue-600',
      bg: 'bg-blue-50 dark:bg-blue-900/20',
      date: 'Today',
    },
    {
      label: t('update.deadline'),
      desc: 'Last date to apply for PM-KISAN 15th installment is approaching.',
      icon: <Calendar size={24} />,
      color: 'text-amber-600',
      bg: 'bg-amber-50 dark:bg-amber-900/20',
      date: 'In 3 Days',
    },
    {
      label: t('update.scholarship'),
      desc: 'National Scholarship Portal open for academic year 2026-27.',
      icon: <GraduationCap size={24} />,
      color: 'text-green-600',
      bg: 'bg-green-50 dark:bg-green-900/20',
      date: 'New',
    },
    {
      label: t('update.announcement'),
      desc: 'Digital Life Certificate (Jeevan Pramaan) submission extended.',
      icon: <AlertCircle size={24} />,
      color: 'text-purple-600',
      bg: 'bg-purple-50 dark:bg-purple-900/20',
      date: 'Important',
    },
  ];

  return (
    <section className="py-12 bg-gray-50 dark:bg-[#0A0F2C]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            {t('latest.title')}
          </h2>
          <p className="mt-1 text-gray-600 dark:text-gray-400">
            {t('latest.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {updates.map((opp, i) => (
            <Link
              key={i}
              href="/schemes"
              className="bg-white dark:bg-[#111640] border border-gray-200 dark:border-white/10 rounded-xl p-5 hover:-translate-y-1 hover:shadow-lg transition-all duration-300 group flex flex-col h-full"
            >
              <div className="flex justify-between items-start mb-4">
                <div className={`${opp.color} ${opp.bg} p-2.5 rounded-lg group-hover:scale-110 transition-transform duration-300`}>
                  {opp.icon}
                </div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded">
                  {opp.date}
                </span>
              </div>
              <h3 className="font-bold text-gray-900 dark:text-white mb-2 text-sm uppercase tracking-wide opacity-80">
                {opp.label}
              </h3>
              <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed font-medium">
                {opp.desc}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

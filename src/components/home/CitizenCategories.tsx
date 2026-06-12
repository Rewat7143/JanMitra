"use client";

import React from 'react';
import Link from 'next/link';
import { schemes } from '@/lib/schemes-data';
import { Sprout, GraduationCap, Users, Briefcase, Heart, Accessibility } from 'lucide-react';
import { useLanguage } from '@/lib/LanguageContext';

export default function CitizenCategories() {
  const { t } = useLanguage();

  const categories = [
    {
      label: t('cat.farmer'),
      desc: t('cat.farmerDesc'),
      icon: <Sprout size={28} />,
      filter: 'farmer',
      count: schemes.filter(s => s.category === 'agriculture').length,
      color: 'text-green-600',
      bg: 'bg-green-50 dark:bg-green-900/10',
      border: 'border-green-200 dark:border-green-800',
    },
    {
      label: t('cat.student'),
      desc: t('cat.studentDesc'),
      icon: <GraduationCap size={28} />,
      filter: 'student',
      count: schemes.filter(s => s.category === 'education').length,
      color: 'text-blue-600',
      bg: 'bg-blue-50 dark:bg-blue-900/10',
      border: 'border-blue-200 dark:border-blue-800',
    },
    {
      label: t('cat.women'),
      desc: t('cat.womenDesc'),
      icon: <Users size={28} />,
      filter: 'women',
      count: schemes.filter(s => s.category === 'women').length,
      color: 'text-pink-600',
      bg: 'bg-pink-50 dark:bg-pink-900/10',
      border: 'border-pink-200 dark:border-pink-800',
    },
    {
      label: t('cat.entrepreneur'),
      desc: t('cat.entrepreneurDesc'),
      icon: <Briefcase size={28} />,
      filter: 'entrepreneur',
      count: schemes.filter(s => s.category === 'employment').length,
      color: 'text-purple-600',
      bg: 'bg-purple-50 dark:bg-purple-900/10',
      border: 'border-purple-200 dark:border-purple-800',
    },
    {
      label: t('cat.senior'),
      desc: t('cat.seniorDesc'),
      icon: <Heart size={28} />,
      filter: 'senior-citizen',
      count: schemes.filter(s => s.category === 'social' && s.eligibility?.maxAge !== undefined && s.eligibility.maxAge >= 60).length,
      color: 'text-indigo-600',
      bg: 'bg-indigo-50 dark:bg-indigo-900/10',
      border: 'border-indigo-200 dark:border-indigo-800',
    },
    {
      label: t('cat.disability'),
      desc: t('cat.disabilityDesc'),
      icon: <Accessibility size={28} />,
      filter: 'disability',
      count: schemes.filter(s => s.category === 'social').length, // Simplified count
      color: 'text-amber-600',
      bg: 'bg-amber-50 dark:bg-amber-900/10',
      border: 'border-amber-200 dark:border-amber-800',
    },
  ];

  return (
    <section className="py-12 bg-gray-50 dark:bg-[#0A0F2C]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            {t('cat.title')}
          </h2>
          <p className="mt-1 text-gray-600 dark:text-gray-400">
            {t('cat.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {categories.map((cat, i) => (
            <Link
              key={i}
              href={`/schemes?category=${cat.filter}`}
              className={`flex items-start gap-4 p-5 rounded-xl border ${cat.border} ${cat.bg} hover:-translate-y-1 hover:shadow-lg transition-all duration-300 group`}
            >
              <div className={`${cat.color} flex-shrink-0 mt-0.5 group-hover:scale-110 transition-transform duration-300`}>
                {cat.icon}
              </div>
              <div>
                <h3 className="font-bold text-gray-900 dark:text-white text-base">
                  {cat.label}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-0.5">
                  {cat.desc}
                </p>
                <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 mt-2 inline-block">
                  {cat.count} {t('cat.available')} →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

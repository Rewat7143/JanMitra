"use client";

import React from 'react';
import { ShieldAlert, Calendar, AlertTriangle, Bell } from 'lucide-react';
import { useLanguage } from '@/lib/LanguageContext';

export default function CitizenAlerts() {
  const { t } = useLanguage();

  const announcements = [
    {
      icon: <Calendar size={18} />,
      title: t('alerts.aadhaarTitle'),
      desc: t('alerts.aadhaarDesc'),
      date: 'Deadline: 30 June 2025',
      iconColor: 'text-amber-600',
    },
    {
      icon: <Bell size={18} />,
      title: t('alerts.scholarshipTitle'),
      desc: t('alerts.scholarshipDesc'),
      date: 'Apply before July 2025',
      iconColor: 'text-blue-600',
    },
  ];

  const scamAlerts = [
    {
      icon: <ShieldAlert size={18} />,
      title: t('alerts.fakeKycTitle'),
      desc: t('alerts.fakeKycDesc'),
      iconColor: 'text-red-600',
    },
    {
      icon: <AlertTriangle size={18} />,
      title: t('alerts.pwdSafetyTitle'),
      desc: t('alerts.pwdSafetyDesc'),
      iconColor: 'text-orange-600',
    },
  ];

  return (
    <section className="py-12 bg-white dark:bg-[#0D1230]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          
          {/* Column 1: Important Announcements */}
          <div>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-1">
              {t('alerts.announcements')}
            </h2>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-5">
              {t('alerts.announcementsDesc')}
            </p>
            <div className="space-y-4">
              {announcements.map((item, i) => (
                <div key={i} className="flex items-start gap-3 p-4 bg-gray-50 dark:bg-white/5 rounded-lg border border-gray-100 dark:border-white/10 hover:-translate-y-1 hover:shadow-md transition-all duration-300">
                  <div className={`${item.iconColor} mt-0.5 flex-shrink-0`}>
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white text-sm mb-1">{item.title}</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{item.desc}</p>
                    <span className="text-xs font-semibold text-gray-500 mt-2 inline-block">{item.date}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Column 2: Scam & Digital Safety */}
          <div>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-1">
              {t('alerts.scamAlerts')}
            </h2>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-5">
              {t('alerts.scamAlertsDesc')}
            </p>
            <div className="space-y-4">
              {scamAlerts.map((item, i) => (
                <div key={i} className="flex items-start gap-3 p-4 bg-red-50/50 dark:bg-red-900/5 rounded-lg border border-red-100 dark:border-red-900/20 hover:-translate-y-1 hover:shadow-md transition-all duration-300">
                  <div className={`${item.iconColor} mt-0.5 flex-shrink-0`}>
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white text-sm mb-1">{item.title}</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

'use client';

import React from 'react';
import { useLanguage } from '@/lib/LanguageContext';

export interface FilterState {
  state: string;
  category: string;
  gender: string;
  ageGroup: string;
  occupation: string;
  incomeRange: string;
  student: boolean;
  disability: boolean;
}

interface SchemeFilterProps {
  filters: FilterState;
  onChange: (newFilters: FilterState) => void;
}

const CATEGORIES = [
  'agriculture', 'education', 'health', 'housing', 'employment', 'women', 'finance', 'social',
  'farmer', 'student', 'entrepreneur', 'senior-citizen', 'disability'
];

const STATES = [
  'Andhra Pradesh', 'Telangana', 'Maharashtra', 'Karnataka', 'Tamil Nadu', 'Kerala', 'Gujarat', 'Rajasthan', 'Uttar Pradesh', 'Madhya Pradesh', 'Bihar', 'West Bengal'
];

const OCCUPATIONS = [
  'farmer', 'student', 'entrepreneur', 'unemployed', 'business', 'salaried'
];

export default function SchemeFilter({ filters, onChange }: SchemeFilterProps) {
  const { t } = useLanguage();

  const updateFilter = (key: keyof FilterState, value: string | boolean) => {
    onChange({ ...filters, [key]: value });
  };

  return (
    <div className="bg-white dark:bg-[#111640] rounded-xl border border-gray-200 dark:border-white/10 p-5 space-y-6">
      <div>
        <h3 className="font-bold text-gray-900 dark:text-white flex items-center gap-2 mb-4">
          <svg className="w-5 h-5 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
          </svg>
          Smart Filters
        </h3>
      </div>

      {/* Basic Filters */}
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Category</label>
          <select 
            value={filters.category} 
            onChange={(e) => updateFilter('category', e.target.value)}
            className="w-full bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-lg p-2.5 text-sm outline-none focus:border-[#138808]"
          >
            <option value="">All Categories</option>
            {CATEGORIES.map(cat => (
              <option key={cat} value={cat}>{cat.charAt(0).toUpperCase() + cat.slice(1)}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">State</label>
          <select 
            value={filters.state} 
            onChange={(e) => updateFilter('state', e.target.value)}
            className="w-full bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-lg p-2.5 text-sm outline-none focus:border-[#138808]"
          >
            <option value="">All States</option>
            {STATES.map(state => (
              <option key={state} value={state}>{state}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Gender</label>
          <select 
            value={filters.gender} 
            onChange={(e) => updateFilter('gender', e.target.value)}
            className="w-full bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-lg p-2.5 text-sm outline-none focus:border-[#138808]"
          >
            <option value="">All</option>
            <option value="female">Women Only</option>
            <option value="male">Men Only</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Age Group</label>
          <select 
            value={filters.ageGroup} 
            onChange={(e) => updateFilter('ageGroup', e.target.value)}
            className="w-full bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-lg p-2.5 text-sm outline-none focus:border-[#138808]"
          >
            <option value="">All Ages</option>
            <option value="youth">Youth (18-35)</option>
            <option value="adult">Adult (36-59)</option>
            <option value="senior">Senior Citizen (60+)</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Occupation</label>
          <select 
            value={filters.occupation} 
            onChange={(e) => updateFilter('occupation', e.target.value)}
            className="w-full bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-lg p-2.5 text-sm outline-none focus:border-[#138808]"
          >
            <option value="">All Occupations</option>
            {OCCUPATIONS.map(occ => (
              <option key={occ} value={occ}>{occ.charAt(0).toUpperCase() + occ.slice(1)}</option>
            ))}
          </select>
        </div>
      </div>

      <hr className="border-gray-100 dark:border-white/10" />

      {/* Checkbox Filters */}
      <div className="space-y-3">
        <label className="flex items-center gap-3 cursor-pointer group">
          <input 
            type="checkbox" 
            checked={filters.student}
            onChange={(e) => updateFilter('student', e.target.checked)}
            className="w-4 h-4 text-[#138808] rounded border-gray-300 focus:ring-[#138808]" 
          />
          <span className="text-sm text-gray-700 dark:text-gray-300 group-hover:text-gray-900 dark:group-hover:text-white">Student</span>
        </label>
        
        <label className="flex items-center gap-3 cursor-pointer group">
          <input 
            type="checkbox" 
            checked={filters.disability}
            onChange={(e) => updateFilter('disability', e.target.checked)}
            className="w-4 h-4 text-[#138808] rounded border-gray-300 focus:ring-[#138808]" 
          />
          <span className="text-sm text-gray-700 dark:text-gray-300 group-hover:text-gray-900 dark:group-hover:text-white">Person with Disability</span>
        </label>
      </div>

      <button
        onClick={() => onChange({
          state: '', category: '', gender: '', ageGroup: '', occupation: '', incomeRange: '', student: false, disability: false
        })}
        className="w-full py-2 text-sm font-medium text-gray-500 hover:text-gray-900 dark:hover:text-white transition-colors"
      >
        Clear All Filters
      </button>
    </div>
  );
}

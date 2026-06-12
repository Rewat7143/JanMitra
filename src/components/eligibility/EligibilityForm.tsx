'use client';

import React, { useState, useCallback } from 'react';
import { useLanguage } from '@/lib/LanguageContext';
import type { EligibilityProfile } from '@/lib/types';

const INDIAN_STATES = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
  'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand',
  'Karnataka', 'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur',
  'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Punjab',
  'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura',
  'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
  'Andaman and Nicobar Islands', 'Chandigarh', 'Dadra and Nagar Haveli and Daman and Diu',
  'Delhi', 'Jammu and Kashmir', 'Ladakh', 'Lakshadweep', 'Puducherry',
];

interface FormState {
  name: string;
  age: string;
  gender: string;
  state: string;
  occupation: string;
  income: string;
  category: string;
  disability: boolean;
  student: boolean;
}

const EMPTY: FormState = {
  name: '', age: '', gender: '', state: '',
  occupation: '', income: '', category: '',
  disability: false, student: false,
};

interface EligibilityFormProps {
  onSubmit: (profile: EligibilityProfile) => void;
  loading: boolean;
}

export default function EligibilityForm({ onSubmit, loading }: EligibilityFormProps) {
  const { t } = useLanguage();
  const [form, setForm] = useState<FormState>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});

  const set = (field: keyof FormState, value: string | boolean) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  const validate = (): boolean => {
    const e: Partial<Record<keyof FormState, string>> = {};
    if (!form.name.trim()) e.name = t('elig.errName');
    if (!form.age || parseInt(form.age) < 0 || parseInt(form.age) > 150) e.age = t('elig.errAge');
    if (!form.gender) e.gender = t('elig.errGender');
    if (!form.state) e.state = t('elig.errState');
    if (!form.occupation) e.occupation = t('elig.errOccupation');
    if (!form.income) e.income = t('elig.errIncome');
    if (!form.category) e.category = t('elig.errCategory');
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      if (!validate()) return;
      onSubmit({
        name: form.name.trim(),
        age: parseInt(form.age),
        gender: form.gender as EligibilityProfile['gender'],
        state: form.state,
        occupation: form.occupation,
        income: parseInt(form.income),
        category: form.category as EligibilityProfile['category'],
        disability: form.disability,
        student: form.student,
      });
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [form, onSubmit]
  );

  const inputBase = `w-full px-4 py-3 rounded-xl
    bg-white dark:bg-white/5
    border border-gray-300 dark:border-white/10
    text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500
    focus:outline-none focus:ring-2 focus:ring-[#FF6B35] focus:border-transparent
    transition-all duration-200 text-sm`;

  const selectBase = `${inputBase} appearance-none bg-[url('data:image/svg+xml;charset=UTF-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2224%22%20height%3D%2224%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%23999%22%20stroke-width%3D%222%22%3E%3Cpath%20d%3D%22M6%209l6%206%206-6%22%2F%3E%3C%2Fsvg%3E')] bg-[length:20px] bg-[right_12px_center] bg-no-repeat pr-10`;

  const labelClass = 'block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5';
  const errorClass = 'text-xs text-red-500 dark:text-red-400 mt-1';

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="rounded-2xl overflow-hidden border border-gray-200 dark:border-white/10
                      bg-white/80 dark:bg-[#111640]/80 backdrop-blur-sm shadow-lg">
        <div className="p-6 md:p-8 space-y-6">
          {/* Row 1: Name + Age */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label htmlFor="elig-name" className={labelClass}>{t('elig.name')}</label>
              <input id="elig-name" type="text" value={form.name}
                onChange={(e) => set('name', e.target.value)}
                placeholder={t('elig.namePlaceholder')} className={inputBase} />
              {errors.name && <p className={errorClass}>{errors.name}</p>}
            </div>
            <div>
              <label htmlFor="elig-age" className={labelClass}>{t('elig.age')}</label>
              <input id="elig-age" type="number" min="0" max="150" value={form.age}
                onChange={(e) => set('age', e.target.value)}
                placeholder="25" className={inputBase} />
              {errors.age && <p className={errorClass}>{errors.age}</p>}
            </div>
          </div>

          {/* Row 2: Gender + Category */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label htmlFor="elig-gender" className={labelClass}>{t('elig.gender')}</label>
              <select id="elig-gender" value={form.gender}
                onChange={(e) => set('gender', e.target.value)} className={selectBase}>
                <option value="">{t('elig.selectGender')}</option>
                <option value="male">{t('schemes.male')}</option>
                <option value="female">{t('schemes.female')}</option>
                <option value="other">{t('schemes.other')}</option>
              </select>
              {errors.gender && <p className={errorClass}>{errors.gender}</p>}
            </div>
            <div>
              <label htmlFor="elig-category" className={labelClass}>{t('elig.category')}</label>
              <select id="elig-category" value={form.category}
                onChange={(e) => set('category', e.target.value)} className={selectBase}>
                <option value="">{t('elig.selectCategory')}</option>
                <option value="general">{t('elig.general')}</option>
                <option value="obc">{t('elig.obc')}</option>
                <option value="sc">{t('elig.sc')}</option>
                <option value="st">{t('elig.st')}</option>
              </select>
              {errors.category && <p className={errorClass}>{errors.category}</p>}
            </div>
          </div>

          {/* Row 3: State + Occupation */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label htmlFor="elig-state" className={labelClass}>{t('elig.state')}</label>
              <select id="elig-state" value={form.state}
                onChange={(e) => set('state', e.target.value)} className={selectBase}>
                <option value="">{t('schemes.selectState')}</option>
                {INDIAN_STATES.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
              {errors.state && <p className={errorClass}>{errors.state}</p>}
            </div>
            <div>
              <label htmlFor="elig-occupation" className={labelClass}>{t('elig.occupation')}</label>
              <select id="elig-occupation" value={form.occupation}
                onChange={(e) => set('occupation', e.target.value)} className={selectBase}>
                <option value="">{t('schemes.selectOccupation')}</option>
                <option value="farmer">{t('schemes.farmer')}</option>
                <option value="student">{t('schemes.student')}</option>
                <option value="business">{t('schemes.business')}</option>
                <option value="employed">{t('schemes.employed')}</option>
                <option value="unemployed">{t('schemes.unemployed')}</option>
                <option value="self-employed">{t('schemes.selfEmployed')}</option>
                <option value="artisan">{t('schemes.artisan')}</option>
                <option value="other">{t('schemes.otherOccupation')}</option>
              </select>
              {errors.occupation && <p className={errorClass}>{errors.occupation}</p>}
            </div>
          </div>

          {/* Row 4: Income */}
          <div>
            <label htmlFor="elig-income" className={labelClass}>{t('elig.income')}</label>
            <select id="elig-income" value={form.income}
              onChange={(e) => set('income', e.target.value)} className={selectBase}>
              <option value="">{t('schemes.selectIncome')}</option>
              <option value="50000">{t('elig.incomeBelow1L')}</option>
              <option value="200000">{t('elig.income1to3L')}</option>
              <option value="400000">{t('elig.income3to5L')}</option>
              <option value="750000">{t('elig.income5to10L')}</option>
              <option value="1500000">{t('elig.incomeAbove10L')}</option>
            </select>
            {errors.income && <p className={errorClass}>{errors.income}</p>}
          </div>

          {/* Row 5: Toggles */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {/* Disability */}
            <label className="flex items-center gap-3 cursor-pointer group">
              <div className="relative">
                <input type="checkbox" checked={form.disability}
                  onChange={(e) => set('disability', e.target.checked)}
                  className="sr-only peer" />
                <div className="w-11 h-6 rounded-full bg-gray-200 dark:bg-white/10
                  peer-checked:bg-[#138808] transition-colors duration-200" />
                <div className="absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow-sm
                  transition-transform duration-200 peer-checked:translate-x-5" />
              </div>
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300 group-hover:text-gray-900 dark:group-hover:text-white transition-colors">
                {t('elig.disability')}
              </span>
            </label>

            {/* Student */}
            <label className="flex items-center gap-3 cursor-pointer group">
              <div className="relative">
                <input type="checkbox" checked={form.student}
                  onChange={(e) => set('student', e.target.checked)}
                  className="sr-only peer" />
                <div className="w-11 h-6 rounded-full bg-gray-200 dark:bg-white/10
                  peer-checked:bg-[#138808] transition-colors duration-200" />
                <div className="absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow-sm
                  transition-transform duration-200 peer-checked:translate-x-5" />
              </div>
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300 group-hover:text-gray-900 dark:group-hover:text-white transition-colors">
                {t('elig.student')}
              </span>
            </label>
          </div>
        </div>

        {/* Submit Bar */}
        <div className="px-6 md:px-8 py-4 bg-gray-50 dark:bg-white/[0.02] border-t border-gray-200 dark:border-white/10
                        flex flex-col sm:flex-row items-center gap-3">
          <button
            type="submit"
            disabled={loading}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-3.5
              bg-gradient-to-r from-[#FF6B35] to-[#e55d2b] hover:from-[#e55d2b] hover:to-[#d04f1f]
              text-white font-semibold rounded-xl shadow-lg shadow-[#FF6B35]/25
              hover:shadow-xl hover:shadow-[#FF6B35]/30
              disabled:opacity-50 disabled:cursor-not-allowed
              transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98]
              focus:outline-none focus:ring-2 focus:ring-[#FF6B35] focus:ring-offset-2
              dark:focus:ring-offset-[#0A0F2C]"
            aria-label={t('elig.submit')}
          >
            {loading ? (
              <>
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                {t('elig.checking')}
              </>
            ) : (
              <>
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                {t('elig.submit')}
              </>
            )}
          </button>
          <button
            type="button"
            onClick={() => { setForm(EMPTY); setErrors({}); }}
            className="w-full sm:w-auto px-6 py-3.5 text-sm font-medium rounded-xl
              text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white
              bg-gray-100 dark:bg-white/5 hover:bg-gray-200 dark:hover:bg-white/10
              border border-gray-300 dark:border-white/10
              transition-all duration-200
              focus:outline-none focus:ring-2 focus:ring-[#FF6B35] focus:ring-offset-2
              dark:focus:ring-offset-[#0A0F2C]"
          >
            {t('schemes.clear')}
          </button>
        </div>
      </div>
    </form>
  );
}

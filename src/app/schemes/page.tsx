"use client";

import { useState, useMemo, useEffect, Suspense } from "react";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import { useLanguage } from "@/lib/LanguageContext";
import SchemeFilter, { FilterState } from "@/components/schemes/SchemeFilter";
import SchemeCard from "@/components/schemes/SchemeCard";
import { schemes } from "@/lib/schemes-data";
import { X } from "lucide-react";

function SchemesContent() {
  const { t } = useLanguage();
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  
  // Read initial state from URL
  const [filters, setFilters] = useState<FilterState>({
    state: searchParams.get('state') || '',
    category: searchParams.get('category') || '',
    gender: searchParams.get('gender') || '',
    ageGroup: searchParams.get('ageGroup') || '',
    occupation: searchParams.get('occupation') || '',
    incomeRange: searchParams.get('incomeRange') || '',
    student: searchParams.get('student') === 'true',
    disability: searchParams.get('disability') === 'true'
  });

  // Sync state when URL query params change (e.g. back button)
  useEffect(() => {
    setFilters({
      state: searchParams.get('state') || '',
      category: searchParams.get('category') || '',
      gender: searchParams.get('gender') || '',
      ageGroup: searchParams.get('ageGroup') || '',
      occupation: searchParams.get('occupation') || '',
      incomeRange: searchParams.get('incomeRange') || '',
      student: searchParams.get('student') === 'true',
      disability: searchParams.get('disability') === 'true'
    });
  }, [searchParams]);

  // Update URL when filters change
  const handleFilterChange = (newFilters: FilterState) => {
    setFilters(newFilters);
    const params = new URLSearchParams();
    
    Object.entries(newFilters).forEach(([key, value]) => {
      if (value) {
        params.set(key, String(value));
      }
    });

    // Preserve search query if it exists
    const q = searchParams.get('q');
    if (q) params.set('q', q);

    router.push(`${pathname}?${params.toString()}`);
  };

  const removeFilter = (key: keyof FilterState) => {
    const newFilters = { ...filters, [key]: typeof filters[key] === 'boolean' ? false : '' };
    handleFilterChange(newFilters);
  };

  const filteredSchemes = useMemo(() => {
    return schemes.filter(scheme => {
      // Handle pseudo-categories that map to specific logic
      let effectiveCategory = filters.category;
      let reqOccupation = filters.occupation;
      let reqGender = filters.gender;
      let reqStudent = filters.student;
      let reqAgeGroup = filters.ageGroup;
      let reqDisability = filters.disability;

      if (filters.category === 'farmer') {
        effectiveCategory = '';
        reqOccupation = 'farmer';
      } else if (filters.category === 'student') {
        effectiveCategory = '';
        reqStudent = true;
      } else if (filters.category === 'entrepreneur') {
        effectiveCategory = '';
        reqOccupation = 'entrepreneur';
      } else if (filters.category === 'senior-citizen') {
        effectiveCategory = '';
        reqAgeGroup = 'senior';
      } else if (filters.category === 'disability') {
        effectiveCategory = '';
        reqDisability = true;
      }

      // Search query filtering
      const q = searchParams.get('q');
      if (q) {
        const query = q.toLowerCase();
        const name = (scheme.name.en || '').toLowerCase();
        const desc = (scheme.description.en || '').toLowerCase();
        if (!name.includes(query) && !desc.includes(query) && !scheme.category.includes(query)) {
          return false;
        }
      }

      // Category filter
      if (effectiveCategory && scheme.category !== effectiveCategory) return false;
      
      // Gender filter
      if (reqGender && scheme.eligibility?.gender && scheme.eligibility.gender !== 'all') {
        if (scheme.eligibility.gender !== reqGender) return false;
      }
      
      // Occupation filter
      if (reqOccupation && scheme.eligibility?.occupations?.length) {
        if (!scheme.eligibility.occupations.includes(reqOccupation)) return false;
      }
      
      // State filter
      if (filters.state && scheme.eligibility?.states?.length) {
        if (!scheme.eligibility.states.includes(filters.state)) return false;
      }

      // Age Group
      if (reqAgeGroup === 'senior') {
        // Must allow seniors (60+)
        if (scheme.eligibility?.maxAge !== undefined && scheme.eligibility.maxAge < 60) return false;
      }

      // Student flag
      if (reqStudent && scheme.category !== 'education') {
         // rough approximation: if student is required, mostly education or student-specific schemes
         if (!scheme.eligibility?.occupations?.includes('student')) {
             if ((scheme.category as string) !== 'education') return false;
         }
      }

      return true;
    });
  }, [filters, searchParams]);

  // Generate active filter chips
  const activeChips = [];
  if (filters.category) activeChips.push({ key: 'category', label: `Category: ${formatLabel(filters.category)}` });
  if (filters.state) activeChips.push({ key: 'state', label: `State: ${filters.state}` });
  if (filters.gender) activeChips.push({ key: 'gender', label: `Gender: ${formatLabel(filters.gender)}` });
  if (filters.ageGroup) activeChips.push({ key: 'ageGroup', label: `Age: ${formatLabel(filters.ageGroup)}` });
  if (filters.occupation) activeChips.push({ key: 'occupation', label: `Occupation: ${formatLabel(filters.occupation)}` });
  if (filters.student) activeChips.push({ key: 'student', label: 'Student' });
  if (filters.disability) activeChips.push({ key: 'disability', label: 'Person with Disability' });

  // Build dynamic title for the schemes count
  let resultTitle = `${t('schemes.showingFiltered')} ${filteredSchemes.length} ${t('schemes.schemesText')}`;
  if (filters.category && ['farmer', 'student', 'women', 'entrepreneur', 'senior-citizen', 'disability'].includes(filters.category)) {
    const catTranslationKey = filters.category === 'senior-citizen' ? 'cat.senior' : `cat.${filters.category}`;
    let catWord = t(catTranslationKey);
    if (catWord === catTranslationKey) catWord = formatLabel(filters.category); // fallback if not found
    resultTitle = `${t('schemes.showingFiltered')} ${filteredSchemes.length} ${catWord} ${t('schemes.schemesText')}`;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row gap-8">
      
      {/* Sidebar Filter */}
      <div className="w-full md:w-80 flex-shrink-0">
        <SchemeFilter filters={filters} onChange={handleFilterChange} />
      </div>

      {/* Results */}
      <div className="flex-1">
        <div className="mb-4">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            {resultTitle}
          </h2>
        </div>

        {/* Filter Chips */}
        {activeChips.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-6">
            {activeChips.map(chip => (
              <span key={chip.key} className="inline-flex items-center gap-1.5 px-3 py-1 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 text-sm font-medium rounded-full border border-green-200 dark:border-green-800">
                {chip.label}
                <button onClick={() => removeFilter(chip.key as keyof FilterState)} className="hover:text-green-900 dark:hover:text-green-200 transition-colors">
                  <X size={14} />
                </button>
              </span>
            ))}
          </div>
        )}

        {filteredSchemes.length === 0 ? (
          <div className="bg-white dark:bg-[#111640] rounded-xl border border-gray-200 dark:border-white/10 p-12 text-center">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">{t('dir.noSchemes')}</h3>
            <p className="text-gray-500">{t('dir.adjustFilters')}</p>
            <button 
              onClick={() => handleFilterChange({state: '', category: '', gender: '', ageGroup: '', occupation: '', incomeRange: '', student: false, disability: false})}
              className="mt-4 px-4 py-2 bg-[#138808] text-white rounded-lg hover:bg-[#0f6d06]"
            >
              {t('dir.clearFilters')}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
            {filteredSchemes.map(scheme => (
              <SchemeCard key={scheme.id} scheme={scheme} />
            ))}
          </div>
        )}
      </div>

    </div>
  );
}

function formatLabel(val: string) {
  if (!val) return '';
  const parts = val.split('-');
  return parts.map(p => p.charAt(0).toUpperCase() + p.slice(1)).join(' ');
}

export default function SchemesPage() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen pt-24 pb-16 bg-gray-50 dark:bg-[#0A0F2C]">
      {/* Page Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            {t('dir.title')}
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            {t('dir.subtitle')}
          </p>
        </div>
      </div>

      <Suspense fallback={<div className="text-center py-12">Loading schemes...</div>}>
        <SchemesContent />
      </Suspense>
    </div>
  );
}

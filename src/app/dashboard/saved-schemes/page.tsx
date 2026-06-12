'use client'

import { useEffect, useState, useMemo } from 'react'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'
import SchemeCard from '@/components/schemes/SchemeCard'
import SchemeFilter, { FilterState } from '@/components/schemes/SchemeFilter'
import { schemes } from '@/lib/schemes-data'
import type { Scheme } from '@/lib/types'

export default function SavedSchemesPage() {
  const supabase = createClient()
  const [loading, setLoading] = useState(true)
  const [savedSchemes, setSavedSchemes] = useState<Scheme[]>([])

  const [filters, setFilters] = useState<FilterState>({
    state: '', category: '', gender: '', ageGroup: '', occupation: '', incomeRange: '', student: false, disability: false
  });

  useEffect(() => {
    const fetchSaved = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      if (user) {
        const { data, error } = await supabase
          .from('saved_schemes')
          .select('scheme_id')
          .eq('user_id', user.id)
        
        if (data && !error) {
          const savedIds = data.map(d => d.scheme_id)
          const matchedSchemes = schemes.filter(s => savedIds.includes(s.id))
          setSavedSchemes(matchedSchemes)
        }
      }
      setLoading(false)
    }

    fetchSaved()
  }, [supabase])

  const filteredSchemes = useMemo(() => {
    return savedSchemes.filter(scheme => {
      if (filters.category && scheme.category !== filters.category) return false;
      if (filters.gender && scheme.eligibility?.gender && scheme.eligibility.gender !== 'all') {
        if (scheme.eligibility.gender !== filters.gender) return false;
      }
      if (filters.occupation && scheme.eligibility?.occupations?.length) {
        if (!scheme.eligibility.occupations.includes(filters.occupation)) return false;
      }
      if (filters.state && scheme.eligibility?.states?.length) {
        if (!scheme.eligibility.states.includes(filters.state)) return false;
      }
      return true;
    });
  }, [filters, savedSchemes]);

  if (loading) {
    return <div className="p-8 text-center text-gray-500">Loading saved schemes...</div>
  }

  return (
    <div className="animate-fade-in">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Saved Schemes</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
          Schemes you have bookmarked for later review.
        </p>
      </div>
      
      {savedSchemes.length === 0 ? (
        <div className="text-center py-20 bg-white dark:bg-[#111640] rounded-2xl border border-gray-100 dark:border-white/10">
          <div className="text-4xl mb-4">🔖</div>
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">No saved schemes yet</h3>
          <p className="text-gray-500 dark:text-gray-400 mb-6">Explore the schemes directory and bookmark ones you are interested in.</p>
          <Link href="/schemes" className="px-6 py-2.5 bg-[#FF6B35] hover:bg-[#e55d2b] text-white font-medium rounded-xl transition-colors">
            Browse Schemes
          </Link>
        </div>
      ) : (
        <div className="flex flex-col md:flex-row gap-8">
          {/* Sidebar Filter */}
          <div className="w-full md:w-80 flex-shrink-0">
            <SchemeFilter filters={filters} onChange={setFilters} />
          </div>

          <div className="flex-1">
            <div className="mb-6 flex justify-between items-center">
              <h2 className="text-lg font-bold text-gray-900 dark:text-white">
                {filteredSchemes.length} Schemes Match
              </h2>
            </div>
            
            {filteredSchemes.length === 0 ? (
              <div className="bg-white dark:bg-[#111640] rounded-xl border border-gray-200 dark:border-white/10 p-12 text-center">
                <p className="text-gray-500">No saved schemes match the selected filters.</p>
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
      )}
    </div>
  )
}

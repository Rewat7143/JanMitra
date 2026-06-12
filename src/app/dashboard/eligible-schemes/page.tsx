'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'
import EligibilityResults from '@/components/eligibility/EligibilityResults'
import { checkEligibility } from '@/lib/eligibility-checker'
import { schemes } from '@/lib/schemes-data'
import type { EligibilityProfile, EligibilityMatch } from '@/lib/types'

export default function DashboardEligibleSchemes() {
  const supabase = createClient()
  const [loading, setLoading] = useState(true)
  const [profile, setProfile] = useState<EligibilityProfile | null>(null)
  const [results, setResults] = useState<EligibilityMatch[]>([])
  const [userName, setUserName] = useState('')

  useEffect(() => {
    const fetchProfileAndCalculate = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      if (user) {
        const { data, error } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', user.id)
          .single()
        
        if (data && !error && data.age && data.gender && data.state && data.income && data.category) {
          const completeProfile = {
            name: data.name || 'User',
            age: data.age,
            gender: data.gender,
            state: data.state,
            occupation: data.occupation || '',
            income: data.income,
            category: data.category,
            disability: data.disability || false,
            student: data.student || false,
          } as EligibilityProfile

          setProfile(completeProfile)
          setUserName(completeProfile.name)
          const matches = checkEligibility(completeProfile, schemes)
          setResults(matches)
        }
      }
      setLoading(false)
    }

    fetchProfileAndCalculate()
  }, [supabase])

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-32">
        <div className="relative w-16 h-16 mb-4">
          <div className="absolute inset-0 rounded-full border-4 border-gray-200 dark:border-white/10" />
          <div className="absolute inset-0 rounded-full border-4 border-[#138808] border-t-transparent animate-spin" />
        </div>
        <p className="text-gray-500 dark:text-gray-400">Analyzing your profile...</p>
      </div>
    )
  }

  if (!profile) {
    return (
      <div className="text-center py-24 bg-white dark:bg-[#111640] rounded-2xl border border-gray-100 dark:border-white/10 animate-fade-in">
        <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-orange-100 dark:bg-orange-900/20 flex items-center justify-center text-3xl">
          📝
        </div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Profile Incomplete</h2>
        <p className="text-gray-500 dark:text-gray-400 max-w-md mx-auto mb-8">
          We need your full profile details (Age, Gender, State, Income, Category) to accurately match you with government schemes.
        </p>
        <Link 
          href="/dashboard/profile"
          className="inline-flex items-center px-6 py-3 bg-[#FF6B35] hover:bg-[#e55d2b] text-white font-medium rounded-xl transition-colors shadow-lg shadow-[#FF6B35]/20"
        >
          Complete Profile
        </Link>
      </div>
    )
  }

  return (
    <div className="animate-slide-up">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Your Eligible Schemes</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
          Based on your saved profile, these are the schemes you are most likely to qualify for.
        </p>
      </div>
      
      <div className="max-w-4xl">
        <EligibilityResults matches={results} userName={userName} />
      </div>
    </div>
  )
}

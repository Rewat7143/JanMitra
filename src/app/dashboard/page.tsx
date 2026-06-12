'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useLanguage } from '@/lib/LanguageContext'
import { createClient } from '@/lib/supabase/client'
import { Bookmark, FileText, CheckSquare, Search, CheckCircle } from 'lucide-react'
import { schemes, filterSchemes } from '@/lib/schemes-data'
import type { Scheme, EligibilityProfile } from '@/lib/types'
import SchemeCard from '@/components/schemes/SchemeCard'

export default function DashboardOverview() {
  const { t } = useLanguage()
  const supabase = createClient()
  
  const [stats, setStats] = useState({
    saved: 0,
    documents: 0,
    history: 0
  })

  const [profile, setProfile] = useState<EligibilityProfile | null>(null)
  const [recommended, setRecommended] = useState<Scheme[]>([])

  useEffect(() => {
    const fetchData = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) return

      // Fetch saved schemes count
      const { count: savedCount } = await supabase
        .from('saved_schemes')
        .select('*', { count: 'exact', head: true })
        .eq('user_id', user.id)

      // Fetch pending documents count
      const { count: docsCount } = await supabase
        .from('documents')
        .select('*', { count: 'exact', head: true })
        .eq('user_id', user.id)
        .eq('status', 'Pending')

      // Fetch search history count
      const { count: historyCount } = await supabase
        .from('search_history')
        .select('*', { count: 'exact', head: true })
        .eq('user_id', user.id)

      // Fetch Profile
      const { data: profileData } = await supabase
        .from('profiles')
        .select('*')
        .eq('user_id', user.id)
        .single()

      if (profileData) {
        setProfile(profileData as EligibilityProfile)
        // Basic recommendation logic based on state, age, occupation, etc.
        const recs = schemes.filter(scheme => {
          let score = 0;
          if (scheme.eligibility.states?.includes(profileData.state)) score++;
          if (scheme.eligibility.occupations?.includes(profileData.occupation)) score++;
          if (scheme.eligibility.gender === profileData.gender || scheme.eligibility.gender === 'all') score++;
          
          return score >= 1; // Show if at least some matches
        }).slice(0, 4); // Show top 4
        
        setRecommended(recs);
      }

      setStats({
        saved: savedCount || 0,
        documents: docsCount || 0,
        history: historyCount || 0
      })
    }

    fetchData()
  }, [supabase])

  const statCards = [
    {
      title: t('dash.savedCount'),
      value: stats.saved,
      icon: Bookmark,
      color: 'bg-blue-100 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400',
      href: '/dashboard/saved-schemes'
    },
    {
      title: t('dash.pendingDocs'),
      value: stats.documents,
      icon: FileText,
      color: 'bg-amber-100 dark:bg-amber-900/20 text-amber-600 dark:text-amber-400',
      href: '/dashboard/documents'
    },
    {
      title: t('dash.recentSearches'),
      value: stats.history,
      icon: Search,
      color: 'bg-purple-100 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400',
      href: '/dashboard/history'
    }
  ]

  return (
    <div className="space-y-8 animate-fade-in pb-12">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{t('dash.overview')}</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Here's a quick summary of your profile and activities.</p>
      </div>

      {/* Profile Setup Call to Action OR Success State */}
      {!profile ? (
        <div className="bg-gradient-to-r from-[#138808]/10 to-[#FF6B35]/10 border border-[#138808]/20 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
              <CheckSquare className="text-[#138808]" size={24} />
              Complete Your Eligibility Profile
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mt-2 max-w-xl">
              Fill out your permanent profile once, and we'll automatically match you with government schemes you qualify for without needing to enter details repeatedly.
            </p>
          </div>
          <Link 
            href="/dashboard/profile" 
            className="whitespace-nowrap px-6 py-3 bg-[#138808] hover:bg-[#0e6506] text-white font-medium rounded-xl shadow-lg shadow-[#138808]/20 transition-all transform hover:scale-105"
          >
            Update Profile
          </Link>
        </div>
      ) : (
        <div className="bg-green-50 dark:bg-green-900/10 border border-green-200 dark:border-green-800 rounded-2xl p-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-green-100 dark:bg-green-800/30 rounded-full flex items-center justify-center text-green-600 dark:text-green-400 flex-shrink-0">
              <CheckCircle size={28} />
            </div>
            <div>
              <h2 className="text-lg font-bold text-gray-900 dark:text-white">Profile Completed</h2>
              <p className="text-sm text-gray-600 dark:text-gray-400">Your profile is active and we are generating personalized recommendations for you.</p>
            </div>
          </div>
          <Link href="/dashboard/profile" className="text-green-700 dark:text-green-400 text-sm font-medium hover:underline">
            Edit Profile
          </Link>
        </div>
      )}

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {statCards.map((stat, i) => {
          const Icon = stat.icon
          return (
            <Link key={i} href={stat.href} className="block group">
              <div className="bg-white dark:bg-[#111640] p-6 rounded-2xl border border-gray-100 dark:border-white/10 shadow-sm group-hover:shadow-md transition-all">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{stat.title}</p>
                    <p className="text-3xl font-bold text-gray-900 dark:text-white mt-2">{stat.value}</p>
                  </div>
                  <div className={`p-4 rounded-xl ${stat.color}`}>
                    <Icon size={24} />
                  </div>
                </div>
              </div>
            </Link>
          )
        })}
      </div>

      {/* Recommended For Me */}
      {profile && recommended.length > 0 && (
        <div className="pt-4 border-t border-gray-100 dark:border-white/10">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">Recommended For Me</h2>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Schemes tailored to your profile ({profile.state}, {profile.occupation})</p>
            </div>
            <Link href="/dashboard/eligible-schemes" className="text-sm font-medium text-blue-600 dark:text-blue-400 hover:underline">
              View All
            </Link>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
            {recommended.map(scheme => (
              <SchemeCard key={scheme.id} scheme={scheme} />
            ))}
          </div>
        </div>
      )}

    </div>
  )
}

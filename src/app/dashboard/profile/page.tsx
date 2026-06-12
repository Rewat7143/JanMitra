'use client'

import { useEffect, useState } from 'react'
import { useLanguage } from '@/lib/LanguageContext'
import { createClient } from '@/lib/supabase/client'
import type { EligibilityProfile } from '@/lib/types'

const INDIAN_STATES = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
  'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand',
  'Karnataka', 'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur',
  'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Punjab',
  'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura',
  'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
  'Andaman and Nicobar Islands', 'Chandigarh', 'Dadra and Nagar Haveli and Daman and Diu',
  'Delhi', 'Jammu and Kashmir', 'Ladakh', 'Lakshadweep', 'Puducherry',
]

export default function ProfilePage() {
  const { t } = useLanguage()
  const supabase = createClient()
  
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState<{type: 'success'|'error', text: string} | null>(null)
  
  const [profile, setProfile] = useState<Partial<EligibilityProfile>>({
    name: '',
    age: undefined,
    gender: undefined,
    state: '',
    occupation: '',
    income: undefined,
    category: undefined,
    disability: false,
    student: false,
  })

  useEffect(() => {
    const fetchProfile = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      if (user) {
        const { data, error } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', user.id)
          .single()
        
        if (data && !error) {
          setProfile({
            name: data.name || '',
            age: data.age || '',
            gender: data.gender || '',
            state: data.state || '',
            occupation: data.occupation || '',
            income: data.income || '',
            category: data.category || '',
            disability: data.disability || false,
            student: data.student || false,
          })
        }
      }
      setLoading(false)
    }

    fetchProfile()
  }, [supabase])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    setMessage(null)

    const { data: { user } } = await supabase.auth.getUser()
    
    if (user) {
      const { error } = await supabase
        .from('profiles')
        .upsert({
          id: user.id,
          name: profile.name,
          age: profile.age ? Number(profile.age) : null,
          gender: profile.gender || null,
          state: profile.state,
          occupation: profile.occupation,
          income: profile.income ? Number(profile.income) : null,
          category: profile.category || null,
          disability: profile.disability,
          student: profile.student,
          updated_at: new Date().toISOString()
        })

      if (error) {
        setMessage({ type: 'error', text: 'Failed to update profile. ' + error.message })
      } else {
        setMessage({ type: 'success', text: 'Profile updated successfully!' })
      }
    }
    setSaving(false)
  }

  if (loading) {
    return <div className="p-8 text-center text-gray-500">Loading profile...</div>
  }

  const inputBase = `w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-white/10
    bg-white dark:bg-white/5 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500
    focus:outline-none focus:ring-2 focus:ring-[#138808] focus:border-transparent transition-all duration-200`

  return (
    <div className="max-w-3xl animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{t('dash.profile')}</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
          Save your details once to instantly find eligible schemes across the platform.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="mt-8 space-y-6 bg-white dark:bg-[#111640] p-6 sm:p-8 rounded-2xl shadow-sm border border-gray-100 dark:border-white/10">
        
        {message && (
          <div className={`p-4 rounded-xl text-sm font-medium ${message.type === 'success' ? 'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400' : 'bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-400'}`}>
            {message.text}
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">{t('elig.name')}</label>
            <input type="text" value={profile.name || ''} onChange={(e) => setProfile({...profile, name: e.target.value})} className={inputBase} />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">{t('elig.age')}</label>
            <input type="number" min="0" max="150" value={profile.age || ''} onChange={(e) => setProfile({...profile, age: e.target.value as any})} className={inputBase} />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">{t('elig.gender')}</label>
            <select value={profile.gender || ''} onChange={(e) => setProfile({...profile, gender: e.target.value as any})} className={inputBase}>
              <option value="">{t('elig.selectGender')}</option>
              <option value="male">{t('schemes.male')}</option>
              <option value="female">{t('schemes.female')}</option>
              <option value="other">{t('schemes.other')}</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">{t('elig.category')}</label>
            <select value={profile.category || ''} onChange={(e) => setProfile({...profile, category: e.target.value as any})} className={inputBase}>
              <option value="">{t('elig.selectCategory')}</option>
              <option value="general">{t('elig.general')}</option>
              <option value="obc">{t('elig.obc')}</option>
              <option value="sc">{t('elig.sc')}</option>
              <option value="st">{t('elig.st')}</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">{t('elig.state')}</label>
            <select value={profile.state || ''} onChange={(e) => setProfile({...profile, state: e.target.value})} className={inputBase}>
              <option value="">{t('schemes.selectState')}</option>
              {INDIAN_STATES.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">{t('elig.occupation')}</label>
            <select value={profile.occupation || ''} onChange={(e) => setProfile({...profile, occupation: e.target.value})} className={inputBase}>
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
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">{t('elig.income')}</label>
          <select value={profile.income || ''} onChange={(e) => setProfile({...profile, income: e.target.value as any})} className={inputBase}>
            <option value="">{t('schemes.selectIncome')}</option>
            <option value="50000">{t('elig.incomeBelow1L')}</option>
            <option value="200000">{t('elig.income1to3L')}</option>
            <option value="400000">{t('elig.income3to5L')}</option>
            <option value="750000">{t('elig.income5to10L')}</option>
            <option value="1500000">{t('elig.incomeAbove10L')}</option>
          </select>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
          <label className="flex items-center gap-3 cursor-pointer group">
            <div className="relative">
              <input type="checkbox" checked={profile.disability} onChange={(e) => setProfile({...profile, disability: e.target.checked})} className="sr-only peer" />
              <div className="w-11 h-6 rounded-full bg-gray-200 dark:bg-white/10 peer-checked:bg-[#138808] transition-colors duration-200" />
              <div className="absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow-sm transition-transform duration-200 peer-checked:translate-x-5" />
            </div>
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{t('elig.disability')}</span>
          </label>
          <label className="flex items-center gap-3 cursor-pointer group">
            <div className="relative">
              <input type="checkbox" checked={profile.student} onChange={(e) => setProfile({...profile, student: e.target.checked})} className="sr-only peer" />
              <div className="w-11 h-6 rounded-full bg-gray-200 dark:bg-white/10 peer-checked:bg-[#138808] transition-colors duration-200" />
              <div className="absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow-sm transition-transform duration-200 peer-checked:translate-x-5" />
            </div>
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{t('elig.student')}</span>
          </label>
        </div>

        <div className="pt-6 border-t border-gray-100 dark:border-white/10 flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="px-8 py-3 bg-[#138808] hover:bg-[#0e6506] text-white font-semibold rounded-xl shadow-md transition-colors disabled:opacity-50"
          >
            {saving ? 'Saving...' : 'Save Profile'}
          </button>
        </div>
      </form>
    </div>
  )
}

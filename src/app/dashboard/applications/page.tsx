'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { schemes } from '@/lib/schemes-data'

type Application = {
  id: string;
  scheme_id: string;
  status: 'Applied' | 'Under Review' | 'Approved' | 'Rejected';
  applied_at: string;
  updated_at: string;
}

const statusColors = {
  'Applied': 'bg-blue-100 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400',
  'Under Review': 'bg-amber-100 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400',
  'Approved': 'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400',
  'Rejected': 'bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-400',
}

export default function ApplicationsPage() {
  const supabase = createClient()
  const [loading, setLoading] = useState(true)
  const [applications, setApplications] = useState<Application[]>([])

  useEffect(() => {
    const fetchApplications = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      if (user) {
        const { data, error } = await supabase
          .from('applications')
          .select('*')
          .eq('user_id', user.id)
          .order('updated_at', { ascending: false })
        
        if (data && !error) {
          setApplications(data as Application[])
        }
      }
      setLoading(false)
    }

    fetchApplications()
  }, [supabase])

  if (loading) {
    return <div className="p-8 text-center text-gray-500">Loading applications...</div>
  }

  return (
    <div className="animate-fade-in max-w-4xl">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Application Tracker</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
          Track the status of government schemes you've applied for.
        </p>
      </div>

      {applications.length === 0 ? (
        <div className="text-center py-20 bg-white dark:bg-[#111640] rounded-2xl border border-gray-100 dark:border-white/10">
          <div className="text-4xl mb-4">📋</div>
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">No applications tracked</h3>
          <p className="text-gray-500 dark:text-gray-400 mb-6">You haven't tracked any scheme applications yet.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {applications.map(app => {
            const schemeInfo = schemes.find(s => s.id === app.scheme_id)
            const schemeName = schemeInfo ? schemeInfo.name.en : app.scheme_id

            return (
              <div key={app.id} className="bg-white dark:bg-[#111640] p-5 sm:p-6 rounded-2xl border border-gray-100 dark:border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white">{schemeName}</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                    Applied on: {new Date(app.applied_at).toLocaleDateString()}
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${statusColors[app.status]}`}>
                    {app.status}
                  </span>
                  <div className="text-xs text-gray-400">
                    Last updated: {new Date(app.updated_at).toLocaleDateString()}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

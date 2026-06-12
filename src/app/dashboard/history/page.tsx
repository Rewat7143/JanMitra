'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useLanguage } from '@/lib/LanguageContext'
import { Search, ShieldAlert, MessageCircle, Clock } from 'lucide-react'

type HistoryItem = {
  id: string;
  query: any;
  searched_at: string;
}

export default function HistoryPage() {
  const { t } = useLanguage()
  const [history, setHistory] = useState<HistoryItem[]>([])
  const [loading, setLoading] = useState(true)
  const supabase = createClient()

  useEffect(() => {
    const fetchHistory = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) return

      const { data, error } = await supabase
        .from('search_history')
        .select('*')
        .eq('user_id', user.id)
        .order('searched_at', { ascending: false })

      if (data) {
        setHistory(data)
      }
      setLoading(false)
    }

    fetchHistory()
  }, [supabase])

  const getIcon = (type: string) => {
    switch (type) {
      case 'scam_check': return <ShieldAlert size={20} className="text-red-500" />
      case 'ask_janmitra': return <MessageCircle size={20} className="text-blue-500" />
      default: return <Search size={20} className="text-gray-500" />
    }
  }

  const getTitle = (item: HistoryItem) => {
    if (item.query.type === 'scam_check') return 'Scam Analysis'
    if (item.query.type === 'ask_janmitra') return 'Citizen Assistance Chat'
    return 'Scheme Search'
  }

  if (loading) {
    return (
      <div className="flex justify-center py-12">
        <div className="w-8 h-8 border-4 border-[#138808] border-t-transparent rounded-full animate-spin"></div>
      </div>
    )
  }

  return (
    <div className="space-y-6 animate-fade-in max-w-4xl">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
          <Clock className="text-[#FF6B35]" />
          {t('dash.history') || 'Search History'}
        </h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Review your past queries, scam checks, and scheme searches.</p>
      </div>

      {history.length === 0 ? (
        <div className="bg-white dark:bg-[#111640] rounded-2xl border border-gray-100 dark:border-white/10 p-12 text-center">
          <div className="w-16 h-16 bg-gray-100 dark:bg-white/5 rounded-full flex items-center justify-center mx-auto mb-4">
            <Clock size={32} className="text-gray-400" />
          </div>
          <h3 className="text-lg font-bold text-gray-900 dark:text-white">No history yet</h3>
          <p className="text-gray-500 mt-2">Start exploring schemes or checking messages for scams.</p>
        </div>
      ) : (
        <div className="bg-white dark:bg-[#111640] rounded-2xl border border-gray-100 dark:border-white/10 overflow-hidden shadow-sm">
          <ul className="divide-y divide-gray-100 dark:divide-white/10">
            {history.map((item) => (
              <li key={item.id} className="p-4 sm:p-6 hover:bg-gray-50 dark:hover:bg-white/5 transition-colors">
                <div className="flex gap-4">
                  <div className="mt-1 flex-shrink-0">
                    <div className="w-10 h-10 rounded-full bg-gray-100 dark:bg-white/5 flex items-center justify-center">
                      {getIcon(item.query.type)}
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-4">
                      <p className="text-sm font-semibold text-gray-900 dark:text-white truncate">
                        {getTitle(item)}
                      </p>
                      <span className="text-xs text-gray-500 whitespace-nowrap">
                        {new Date(item.searched_at).toLocaleDateString()}
                      </span>
                    </div>
                    
                    <p className="text-sm text-gray-600 dark:text-gray-300 mt-1 break-words line-clamp-2">
                      "{item.query.text}"
                    </p>

                    {item.query.type === 'scam_check' && item.query.result && (
                      <div className="mt-2 inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-gray-100 dark:bg-white/10">
                        Risk Level: <span className="ml-1 capitalize">{item.query.result}</span>
                      </div>
                    )}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}

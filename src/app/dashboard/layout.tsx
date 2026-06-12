'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useLanguage } from '@/lib/LanguageContext'
import { createClient } from '@/lib/supabase/client'
import { LayoutDashboard, User, CheckSquare, Bookmark, FileText, Menu, X, History } from 'lucide-react'

const navItems = [
  { href: '/dashboard', labelKey: 'dash.overview', icon: LayoutDashboard },
  { href: '/dashboard/profile', labelKey: 'dash.profile', icon: User },
  { href: '/dashboard/eligible-schemes', labelKey: 'dash.eligible', icon: CheckSquare },
  { href: '/dashboard/saved-schemes', labelKey: 'dash.saved', icon: Bookmark },
  { href: '/dashboard/documents', labelKey: 'dash.documents', icon: FileText },
  { href: '/dashboard/history', labelKey: 'dash.history', icon: History },
]

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { t } = useLanguage()
  const pathname = usePathname()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const supabase = createClient()
  const [userName, setUserName] = useState<string | null>(null)

  useEffect(() => {
    const fetchProfile = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      if (user) {
        setUserName(user.user_metadata?.full_name || user.email?.split('@')[0])
      }
    }
    fetchProfile()
  }, [supabase])

  return (
    <div className="min-h-screen pt-16 bg-gray-50 dark:bg-[#0A0F2C]">
      {/* Mobile Sidebar Toggle */}
      <div className="lg:hidden p-4 bg-white dark:bg-[#111640] border-b border-gray-200 dark:border-white/10 flex items-center justify-between">
        <span className="font-bold text-gray-900 dark:text-white">{t('nav.dashboard')}</span>
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="p-2 rounded-lg text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-white/5"
        >
          {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <div className="flex max-w-7xl mx-auto">
        {/* Sidebar */}
        <aside
          className={`fixed inset-y-0 left-0 z-40 w-64 pt-16 lg:pt-8 bg-white dark:bg-[#111640] border-r border-gray-200 dark:border-white/10 transform transition-transform duration-300 lg:translate-x-0 lg:static lg:block
            ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}
        >
          <div className="h-full px-4 py-6 overflow-y-auto">
            <div className="mb-8 px-4">
              <p className="text-sm text-gray-500 dark:text-gray-400">{t('dash.welcome')},</p>
              <p className="text-lg font-bold text-gray-900 dark:text-white truncate">
                {userName || 'User'}
              </p>
            </div>
            
            <nav className="space-y-2">
              {navItems.map((item) => {
                const isActive = pathname === item.href
                const Icon = item.icon
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setSidebarOpen(false)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors
                      ${isActive 
                        ? 'bg-[#FF6B35]/10 text-[#FF6B35]' 
                        : 'text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-white/5 hover:text-gray-900 dark:hover:text-white'
                      }`}
                  >
                    <Icon size={20} className={isActive ? 'text-[#FF6B35]' : 'text-gray-400'} />
                    {t(item.labelKey)}
                  </Link>
                )
              })}
            </nav>
          </div>
        </aside>

        {/* Overlay for mobile */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 z-30 bg-black/50 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Main Content */}
        <main className="flex-1 p-6 lg:p-8 overflow-hidden">
          {children}
        </main>
      </div>
    </div>
  )
}

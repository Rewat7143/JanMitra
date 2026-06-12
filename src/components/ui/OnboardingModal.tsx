'use client'

import React, { useState, useEffect } from 'react'
import { X, Bot, ShieldCheck, CheckSquare } from 'lucide-react'
import { useLanguage } from '@/lib/LanguageContext'

export default function OnboardingModal() {
  const { t } = useLanguage()
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    // Check if the user has seen the onboarding modal before
    const hasSeenOnboarding = localStorage.getItem('janmitra_onboarding_seen')
    if (!hasSeenOnboarding) {
      // Small delay for better UX
      const timer = setTimeout(() => {
        setIsOpen(true)
      }, 1500)
      return () => clearTimeout(timer)
    }
  }, [])

  const handleClose = () => {
    setIsOpen(false)
    localStorage.setItem('janmitra_onboarding_seen', 'true')
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-white dark:bg-[#111640] w-full max-w-lg rounded-3xl overflow-hidden shadow-2xl transform transition-all animate-slide-up">
        
        {/* Header Graphic */}
        <div className="bg-gradient-to-br from-[#138808] to-[#FF6B35] h-32 relative">
          <button 
            onClick={handleClose}
            className="absolute top-4 right-4 p-2 bg-black/20 hover:bg-black/40 text-white rounded-full transition-colors"
          >
            <X size={20} />
          </button>
          
          <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-20 h-20 bg-white dark:bg-[#111640] rounded-full flex items-center justify-center shadow-lg">
            <span className="text-4xl">🇮🇳</span>
          </div>
        </div>

        {/* Content */}
        <div className="pt-14 pb-8 px-8 text-center">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
            Welcome to JanMitra
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mb-8">
            Your intelligent citizen assistant for discovering government schemes and detecting digital fraud.
          </p>

          <div className="space-y-6 text-left">
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-[#FF6B35]/10 rounded-2xl flex items-center justify-center text-[#FF6B35]">
                <Bot size={24} />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white">Citizen Assistance</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">Speak naturally in your language to find exactly what you need.</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-blue-500/10 rounded-2xl flex items-center justify-center text-blue-500">
                <CheckSquare size={24} />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white">Smart Eligibility Matching</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">Fill your profile once and let our engine find schemes you qualify for.</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-red-500/10 rounded-2xl flex items-center justify-center text-red-500">
                <ShieldCheck size={24} />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white">Cyber Fraud Protection</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">Paste suspicious messages or URLs to detect scams instantly.</p>
              </div>
            </div>
          </div>

          <button
            onClick={handleClose}
            className="w-full mt-10 py-3.5 bg-gradient-to-r from-[#138808] to-[#1aa80a] hover:from-[#0f6d06] hover:to-[#138808] text-white font-bold rounded-xl shadow-lg shadow-[#138808]/20 transition-transform hover:scale-105"
          >
            Get Started
          </button>
        </div>
      </div>
    </div>
  )
}

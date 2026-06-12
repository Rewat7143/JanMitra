'use client'

import React, { useState, useRef, useEffect } from 'react'
import { useLanguage } from '@/lib/LanguageContext'
import ReactMarkdown from 'react-markdown'
import { Send, Mic, Square, Play, Pause, Square as Stop, User, Bot, AlertCircle } from 'lucide-react'

type Message = {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

export default function AskJanMitraPage() {
  const { language, t } = useLanguage()
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  
  // TTS State
  const [isSpeaking, setIsSpeaking] = useState(false)
  const [isPaused, setIsPaused] = useState(false)
  const [currentSpeechId, setCurrentSpeechId] = useState<string | null>(null)
  
  // Voice Input State
  const [isListening, setIsListening] = useState(false)
  const recognitionRef = useRef<any>(null)
  
  const messagesEndRef = useRef<HTMLDivElement>(null)

  // Example prompts based on language
  const examplePrompts = {
    en: [
      "I am a farmer from Telangana. What schemes am I eligible for?",
      "I need a scholarship for higher education.",
      "I am a widow and need financial assistance.",
      "I want to start a small business. How can the government help?",
    ],
    hi: [
      "मैं तेलंगाना का एक किसान हूँ। मेरे लिए कौन सी योजनाएं हैं?",
      "मुझे उच्च शिक्षा के लिए छात्रवृत्ति चाहिए।",
      "मैं एक विधवा हूँ और मुझे वित्तीय सहायता चाहिए।",
      "मैं एक छोटा व्यवसाय शुरू करना चाहता हूँ।",
    ],
    te: [
      "నేను తెలంగాణ నుండి ఒక రైతను. నాకు ఏ పథకాలు ఉన్నాయి?",
      "నాకు ఉన్నత విద్య కోసం స్కాలర్‌షిప్ కావాలి.",
      "నేను వితంతువును మరియు ఆర్థిక సహాయం కావాలి.",
      "నేను చిన్న వ్యాపారం ప్రారంభించాలనుకుంటున్నాను.",
    ]
  }

  const currentExamples = examplePrompts[language as keyof typeof examplePrompts] || examplePrompts.en

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isLoading])

  // Cleanup TTS on unmount
  useEffect(() => {
    return () => {
      window.speechSynthesis.cancel()
    }
  }, [])

  // Speech Recognition Setup
  useEffect(() => {
    if (typeof window !== 'undefined' && ('SpeechRecognition' in window || 'webkitSpeechRecognition' in window)) {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition
      recognitionRef.current = new SpeechRecognition()
      recognitionRef.current.continuous = false
      recognitionRef.current.interimResults = false
      
      // Map app language to speech recognition language
      const langMap = { en: 'en-IN', hi: 'hi-IN', te: 'te-IN' }
      recognitionRef.current.lang = langMap[language as keyof typeof langMap]

      recognitionRef.current.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript
        setInput(transcript)
        setIsListening(false)
      }

      recognitionRef.current.onerror = (event: any) => {
        console.error('Speech recognition error', event.error)
        setIsListening(false)
      }

      recognitionRef.current.onend = () => {
        setIsListening(false)
      }
    }
  }, [language])

  const handleVoiceInput = () => {
    if (!recognitionRef.current) {
      alert("Speech recognition is not supported in your browser. Please try Chrome.")
      return
    }
    if (isListening) {
      recognitionRef.current.stop()
      setIsListening(false)
    } else {
      recognitionRef.current.start()
      setIsListening(true)
    }
  }

  const handleTTS = (text: string, msgId: string) => {
    // If clicking play on the currently speaking message and it's paused, resume
    if (currentSpeechId === msgId && isPaused) {
      window.speechSynthesis.resume()
      setIsPaused(false)
      setIsSpeaking(true)
      return
    }

    // Stop anything currently speaking
    window.speechSynthesis.cancel()

    const utterance = new SpeechSynthesisUtterance(text)
    
    // Attempt to set voice based on language
    const voices = window.speechSynthesis.getVoices()
    let voice = null
    if (language === 'hi') {
      voice = voices.find(v => v.lang.startsWith('hi'))
    } else if (language === 'te') {
      voice = voices.find(v => v.lang.startsWith('te'))
    } else {
      voice = voices.find(v => v.lang.startsWith('en-IN') || v.lang.startsWith('en-GB'))
    }
    if (voice) utterance.voice = voice

    utterance.onstart = () => {
      setIsSpeaking(true)
      setIsPaused(false)
      setCurrentSpeechId(msgId)
    }
    
    utterance.onend = () => {
      setIsSpeaking(false)
      setIsPaused(false)
      setCurrentSpeechId(null)
    }
    
    utterance.onerror = () => {
      setIsSpeaking(false)
      setIsPaused(false)
      setCurrentSpeechId(null)
    }

    window.speechSynthesis.speak(utterance)
  }

  const pauseTTS = () => {
    window.speechSynthesis.pause()
    setIsPaused(true)
    setIsSpeaking(false)
  }

  const stopTTS = () => {
    window.speechSynthesis.cancel()
    setIsSpeaking(false)
    setIsPaused(false)
    setCurrentSpeechId(null)
  }

  const handleSubmit = async (e?: React.FormEvent, overrideInput?: string) => {
    if (e) e.preventDefault()
    
    const textToSubmit = overrideInput || input
    if (!textToSubmit.trim()) return

    const userMessage: Message = { id: Date.now().toString(), role: 'user', content: textToSubmit }
    setMessages(prev => [...prev, userMessage])
    setInput('')
    setIsLoading(true)
    setError(null)

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: textToSubmit, language })
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to fetch response')
      }

      const assistantMessage: Message = { id: (Date.now() + 1).toString(), role: 'assistant', content: data.response }
      setMessages(prev => [...prev, assistantMessage])
      
      // Auto-play the response
      handleTTS(data.response, assistantMessage.id)
      
    } catch (err: any) {
      console.error(err)
      setError(err.message || 'An error occurred. Please try again later.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-gray-50 dark:bg-[#0A0F2C] flex flex-col items-center pt-20 pb-8 px-4 animate-fade-in">
      
      <div className="w-full max-w-4xl bg-white dark:bg-[#111640] rounded-2xl shadow-xl border border-gray-100 dark:border-white/10 flex flex-col overflow-hidden" style={{ height: '75vh' }}>
        
        {/* Header */}
        <div className="p-4 sm:p-6 border-b border-gray-100 dark:border-white/10 bg-white dark:bg-[#111640] flex items-center justify-between z-10 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#FF6B35] to-[#138808] flex items-center justify-center shadow-md">
              <Bot className="text-white" size={24} />
            </div>
            <div>
              <h1 className="text-lg font-bold text-gray-900 dark:text-white leading-tight">Citizen Assistance</h1>
              <p className="text-xs text-gray-500 dark:text-gray-400 flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-green-500"></span> AI Citizen Assistant
              </p>
            </div>
          </div>
        </div>

        {/* Chat Area */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6 scroll-smooth bg-gray-50/50 dark:bg-transparent">
          
          {messages.length === 0 && (
            <div className="flex flex-col items-center justify-center h-full text-center space-y-6 animate-fade-in">
              <div className="w-20 h-20 bg-gradient-to-br from-[#138808]/10 to-[#FF6B35]/10 rounded-full flex items-center justify-center mb-2">
                <Bot size={40} className="text-[#138808]" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">How can I help you today?</h2>
              <p className="text-gray-500 dark:text-gray-400 max-w-md">
                I can understand your profile, recommend government schemes, explain benefits, and list required documents.
              </p>
              
              <div className="w-full max-w-2xl mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {currentExamples.map((prompt, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSubmit(undefined, prompt)}
                    className="p-4 text-left text-sm bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-xl hover:border-[#FF6B35]/50 hover:shadow-md transition-all text-gray-700 dark:text-gray-300"
                  >
                    "{prompt}"
                  </button>
                ))}
              </div>
            </div>
          )}

          {messages.map((msg) => (
            <div key={msg.id} className={`flex gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'} animate-slide-up`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-1
                ${msg.role === 'user' ? 'bg-[#FF6B35] text-white' : 'bg-[#138808] text-white'}`}>
                {msg.role === 'user' ? <User size={18} /> : <Bot size={18} />}
              </div>
              
              <div className={`max-w-[80%] rounded-2xl p-4 shadow-sm ${
                msg.role === 'user' 
                  ? 'bg-[#FF6B35] text-white rounded-tr-none' 
                  : 'bg-white dark:bg-white/5 border border-gray-100 dark:border-white/10 text-gray-800 dark:text-gray-200 rounded-tl-none prose dark:prose-invert prose-sm max-w-none'
              }`}>
                {msg.role === 'user' ? (
                  msg.content
                ) : (
                  <div className="space-y-4">
                    <ReactMarkdown>{msg.content}</ReactMarkdown>
                    
                    {/* Text-to-Speech Controls */}
                    <div className="flex items-center gap-2 pt-3 mt-3 border-t border-gray-100 dark:border-white/10">
                      {currentSpeechId === msg.id && isSpeaking ? (
                        <button onClick={pauseTTS} className="p-1.5 rounded-lg bg-amber-100 text-amber-700 hover:bg-amber-200 transition-colors" title="Pause">
                          <Pause size={16} />
                        </button>
                      ) : (
                        <button onClick={() => handleTTS(msg.content, msg.id)} className="p-1.5 rounded-lg bg-green-100 text-green-700 hover:bg-green-200 transition-colors" title="Play">
                          <Play size={16} />
                        </button>
                      )}
                      
                      {(currentSpeechId === msg.id && (isSpeaking || isPaused)) && (
                        <button onClick={stopTTS} className="p-1.5 rounded-lg bg-red-100 text-red-700 hover:bg-red-200 transition-colors" title="Stop">
                          <Stop size={16} />
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}

          {isLoading && (
            <div className="flex gap-4 animate-slide-up">
              <div className="w-8 h-8 rounded-full bg-[#138808] text-white flex items-center justify-center flex-shrink-0 mt-1">
                <Bot size={18} />
              </div>
              <div className="bg-white dark:bg-white/5 border border-gray-100 dark:border-white/10 rounded-2xl rounded-tl-none p-4 shadow-sm flex items-center gap-2">
                <div className="w-2 h-2 bg-[#138808] rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                <div className="w-2 h-2 bg-[#138808] rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                <div className="w-2 h-2 bg-[#138808] rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          )}

          {error && (
            <div className="mx-auto w-full max-w-md p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl text-red-600 dark:text-red-400 text-sm flex items-start gap-3">
              <AlertCircle size={20} className="flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold">Failed to get response</p>
                <p className="mt-1">{error}</p>
                <p className="mt-2 text-xs opacity-80">You can still use the regular Scheme Finder and Scam Detector.</p>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="p-4 border-t border-gray-100 dark:border-white/10 bg-white dark:bg-[#111640]">
          <form onSubmit={handleSubmit} className="relative flex items-center">
            <button
              type="button"
              onClick={handleVoiceInput}
              className={`absolute left-3 p-2 rounded-full transition-colors ${
                isListening 
                  ? 'bg-red-100 text-red-600 animate-pulse' 
                  : 'text-gray-400 hover:bg-gray-100 dark:hover:bg-white/10 hover:text-[#FF6B35]'
              }`}
              title="Voice Input"
            >
              {isListening ? <Square size={20} /> : <Mic size={20} />}
            </button>
            
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={isListening ? "Listening..." : "Ask me about government schemes..."}
              className="w-full pl-14 pr-14 py-4 rounded-xl border border-gray-200 dark:border-white/20 bg-gray-50 dark:bg-white/5 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#138808] focus:border-transparent transition-all"
              disabled={isLoading}
            />
            
            <button
              type="submit"
              disabled={!input.trim() || isLoading}
              className="absolute right-3 p-2 rounded-full bg-[#138808] text-white disabled:opacity-50 disabled:bg-gray-400 hover:bg-[#0e6506] transition-colors"
            >
              <Send size={20} className={input.trim() ? "translate-x-0.5" : ""} />
            </button>
          </form>
          <div className="text-center mt-2">
            <span className="text-[10px] text-gray-400 uppercase tracking-wider font-semibold">JanMitra Citizen Assistance</span>
          </div>
        </div>

      </div>
    </div>
  )
}

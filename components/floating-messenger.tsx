"use client"

import { motion, AnimatePresence } from "framer-motion"
import { useState } from "react"
import { useLanguage } from "@/lib/i18n"
import { MessageCircle, X, Send, Heart } from "lucide-react"
import Image from "next/image"

export function FloatingMessenger() {
  const { t, language } = useLanguage()
  const [isOpen, setIsOpen] = useState(false)
  const [message, setMessage] = useState("")
  const [messages, setMessages] = useState<{ text: string; isUser: boolean }[]>([
    { text: t("messenger.greeting"), isUser: false },
  ])

  const handleSend = () => {
    if (!message.trim()) return
    
    setMessages(prev => [...prev, { text: message, isUser: true }])
    setMessage("")

    // Simulate auto-reply
    setTimeout(() => {
      const replies = language === 'bn' 
        ? ['ধন্যবাদ আপনার বার্তার জন্য! 💛', 'শীঘ্রই উত্তর দেওয়া হবে!', 'ভালোবাসা সহ! 🎵']
        : ['Thanks for reaching out! 💛', 'Will get back to you soon!', 'Much love! 🎵']
      const randomReply = replies[Math.floor(Math.random() * replies.length)]
      setMessages(prev => [...prev, { text: randomReply, isUser: false }])
    }, 1000)
  }

  return (
    <>
      {/* Messenger Button */}
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 2, type: "spring", stiffness: 200 }}
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 md:w-16 md:h-16 rounded-full bg-[var(--gold)] shadow-lg shadow-[var(--gold)]/20 flex items-center justify-center group hover:scale-105 transition-transform"
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
            >
              <X className="w-6 h-6 text-[var(--charcoal)]" />
            </motion.div>
          ) : (
            <motion.div
              key="open"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
            >
              <MessageCircle className="w-6 h-6 text-[var(--charcoal)]" />
            </motion.div>
          )}
        </AnimatePresence>
        
        {/* Notification Pulse */}
        {!isOpen && (
          <span className="absolute top-0 right-0 w-4 h-4 bg-red-500 rounded-full animate-pulse" />
        )}
      </motion.button>

      {/* Messenger Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="fixed bottom-24 right-6 z-50 w-[340px] max-w-[calc(100vw-48px)] glass-panel rounded-2xl overflow-hidden shadow-2xl"
          >
            {/* Header */}
            <div className="p-4 bg-gradient-to-r from-[var(--gold)]/10 to-transparent border-b border-[var(--warm-white)]/5">
              <div className="flex items-center gap-3">
                <div className="relative w-12 h-12 rounded-full overflow-hidden ring-2 ring-[var(--gold)]/30">
                  <Image
                    src="https://images.unsplash.com/photo-1516280440614-37939bbacd81?q=80&w=200&auto=format&fit=crop"
                    alt="Britto"
                    fill
                    className="object-cover"
                  />
                  <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-[var(--surface)]" />
                </div>
                <div>
                  <h3 className="font-serif text-lg italic text-[var(--warm-white)]">Britto</h3>
                  <p className="text-xs text-[var(--warm-gray)]">
                    {language === 'bn' ? 'সাধারণত এক ঘন্টার মধ্যে উত্তর দেয়' : 'Usually replies within an hour'}
                  </p>
                </div>
              </div>
            </div>

            {/* Messages */}
            <div className="h-64 overflow-y-auto p-4 space-y-3 scrollbar-thin">
              {messages.map((msg, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${msg.isUser ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] px-4 py-2.5 rounded-2xl text-sm ${
                      msg.isUser
                        ? 'bg-[var(--gold)] text-[var(--charcoal)] rounded-br-md'
                        : 'bg-[var(--surface-elevated)] text-[var(--warm-white)] rounded-bl-md'
                    } ${language === 'bn' ? 'font-[var(--font-bengali)]' : ''}`}
                  >
                    {msg.text}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Input */}
            <div className="p-4 border-t border-[var(--warm-white)]/5">
              <form
                onSubmit={(e) => {
                  e.preventDefault()
                  handleSend()
                }}
                className="flex items-center gap-2"
              >
                <input
                  type="text"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={t("messenger.placeholder")}
                  className={`flex-1 px-4 py-2.5 bg-[var(--surface-elevated)] border border-[var(--warm-white)]/10 rounded-full text-sm text-[var(--warm-white)] placeholder:text-[var(--warm-gray)] focus:border-[var(--gold)] focus:outline-none transition-colors ${language === 'bn' ? 'font-[var(--font-bengali)]' : ''}`}
                />
                <button
                  type="submit"
                  disabled={!message.trim()}
                  className="w-10 h-10 rounded-full bg-[var(--gold)] flex items-center justify-center text-[var(--charcoal)] disabled:opacity-50 hover:bg-[var(--gold-light)] transition-colors"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
              <div className="mt-3 flex items-center justify-center gap-1 text-xs text-[var(--warm-gray)]">
                <span>{language === 'bn' ? 'দ্বারা চালিত' : 'Powered by'}</span>
                <Heart className="w-3 h-3 text-[var(--gold)]" />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { X, Send, Mail, Loader2, Check } from "lucide-react"
import Image from "next/image"
import { useLanguage } from "@/lib/i18n"

export function Messenger() {
  const [open, setOpen] = useState(false)
  const [pulsed, setPulsed] = useState(false)
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [message, setMessage] = useState("")
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)
  const [error, setError] = useState(false)
  const { t } = useLanguage()

  // Pulse attention on load
  useEffect(() => {
    const timer = setTimeout(() => setPulsed(true), 4000)
    return () => clearTimeout(timer)
  }, [])

  // Lock body scroll when open on mobile
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = ""
    }
    return () => { document.body.style.overflow = "" }
  }, [open])

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !email.trim() || !message.trim()) return
    setSending(true)
    setError(false)

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name.trim(), email: email.trim(), message: message.trim() }),
      })
      if (res.ok) {
        setSent(true)
      } else {
        setError(true)
      }
    } catch {
      setError(true)
    } finally {
      setSending(false)
    }
  }

  const reset = () => {
    setSent(false)
    setError(false)
    setName("")
    setEmail("")
    setMessage("")
    setOpen(false)
  }

  return (
    <>
      {/* ── FAB Button ── */}
      <button
        onClick={() => setOpen(true)}
        data-cursor="button"
        aria-label={t("messenger.aria")}
        className={`fixed bottom-6 right-6 z-40 transition-all duration-300 ${
          open ? "scale-0 opacity-0 pointer-events-none" : "scale-100 opacity-100"
        }`}
      >
        <div className="relative group">
          {!pulsed && (
            <span className="absolute inset-0 rounded-full bg-[#C9A227] pulse-ring" />
          )}
          <div className="relative w-14 h-14 rounded-full overflow-hidden ring-2 ring-[#C9A227] group-hover:ring-[#E8BF45] transition-all group-hover:scale-110 shadow-[0_8px_24px_rgba(0,0,0,0.4)] gold-glow">
            <Image
              src="/avatar.png"
              alt="Britto"
              fill
              sizes="56px"
              className="object-cover"
            />
          </div>
          <span className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-[#25D366] border-2 border-[#09080A] group-hover:scale-125 transition-transform" />
        </div>
      </button>

      {/* ── Floating Contact Form ── */}
      <AnimatePresence>
        {open && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={reset}
              className="fixed inset-0 z-40 bg-[#09080A]/60 backdrop-blur-sm sm:bg-transparent sm:backdrop-blur-none sm:pointer-events-none"
            />

            {/* Form panel */}
            <motion.div
              initial={{ scale: 0.88, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.88, opacity: 0, y: 20 }}
              transition={{ type: "spring", stiffness: 300, damping: 28 }}
              className="fixed z-50
                /* Mobile: centered card */
                inset-x-4 bottom-4 top-auto
                /* Desktop: bottom-right floating */
                sm:inset-x-auto sm:bottom-6 sm:right-6 sm:w-[380px]
                origin-bottom-right"
            >
              <div className="glass-premium rounded-2xl overflow-hidden shadow-[0_30px_60px_-20px_rgba(0,0,0,0.8)] border border-white/[0.04]">

                {/* Header */}
                <div className="relative px-5 pt-5 pb-4 border-b border-white/[0.06]">
                  <div className="flex items-center gap-3">
                    <div className="relative w-11 h-11 rounded-full overflow-hidden ring-1.5 ring-[#C9A227]/40 flex-shrink-0">
                      <Image src="/avatar.png" alt="Britto" fill sizes="44px" className="object-cover" />
                      <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-[#25D366] border-[1.5px] border-[#111019]" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-display text-[20px] text-[#EDE8DC] leading-none tracking-[-0.01em]">
                        {t("messenger.name")}
                      </h3>
                      <p className="text-[10px] tracking-[0.2em] uppercase text-[#8A8274] mt-1.5">
                        {t("messenger.status")}
                      </p>
                    </div>
                    <button
                      onClick={reset}
                      className="w-8 h-8 flex items-center justify-center text-[#8A8274] hover:text-[#EDE8DC] transition-colors rounded-full hover:bg-white/[0.04]"
                      aria-label="Close"
                    >
                      <X size={16} />
                    </button>
                  </div>

                  {/* Decorative gold line */}
                  <div className="absolute bottom-0 left-5 right-5 h-px bg-gradient-to-r from-transparent via-[#C9A227]/20 to-transparent" />
                </div>

                {/* Body */}
                <div className="px-5 py-5">
                  <AnimatePresence mode="wait">
                    {!sent ? (
                      <motion.form
                        key="form"
                        initial={{ opacity: 1 }}
                        exit={{ opacity: 0, y: -10 }}
                        onSubmit={onSubmit}
                        className="space-y-4"
                      >
                        {/* Greeting */}
                        <p className="text-[14px] text-[#8A8274] leading-relaxed">
                          {t("messenger.greeting")}
                        </p>

                        {/* Name */}
                        <div className="relative">
                          <input
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                            placeholder={t("messenger.ask_name")}
                            className="w-full bg-[#1A1825] rounded-xl px-4 py-3 text-[14px] text-[#EDE8DC] outline-none placeholder:text-[#4A4840] border border-white/[0.04] focus:border-[#C9A227]/40 transition-colors"
                          />
                        </div>

                        {/* Email */}
                        <div className="relative">
                          <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            placeholder={t("messenger.ask_email")}
                            className="w-full bg-[#1A1825] rounded-xl px-4 py-3 text-[14px] text-[#EDE8DC] outline-none placeholder:text-[#4A4840] border border-white/[0.04] focus:border-[#C9A227]/40 transition-colors"
                          />
                        </div>

                        {/* Message */}
                        <div className="relative">
                          <textarea
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            required
                            rows={3}
                            placeholder={t("messenger.placeholder")}
                            className="w-full bg-[#1A1825] rounded-xl px-4 py-3 text-[14px] text-[#EDE8DC] outline-none placeholder:text-[#4A4840] border border-white/[0.04] focus:border-[#C9A227]/40 transition-colors resize-none"
                          />
                        </div>

                        {/* Error */}
                        {error && (
                          <p className="text-[13px] text-red-400">
                            {t("contact.error")}
                          </p>
                        )}

                        {/* Submit */}
                        <button
                          type="submit"
                          disabled={sending}
                          className="w-full flex items-center justify-center gap-2.5 bg-[#C9A227] hover:bg-[#E8BF45] text-[#09080A] font-medium text-[14px] tracking-wide rounded-xl px-5 py-3.5 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          {sending ? (
                            <>
                              <Loader2 size={15} className="animate-spin" />
                              {t("contact.sending")}
                            </>
                          ) : (
                            <>
                              <Send size={14} />
                              {t("contact.send")}
                            </>
                          )}
                        </button>
                      </motion.form>
                    ) : (
                      <motion.div
                        key="success"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-center py-6"
                      >
                        <div className="w-14 h-14 rounded-full bg-[#C9A227]/10 border border-[#C9A227]/20 flex items-center justify-center mx-auto mb-4">
                          <Check size={24} className="text-[#C9A227]" />
                        </div>
                        <p className="font-display italic text-[28px] text-[#C9A227] leading-tight mb-2">
                          {t("contact.thanks")}
                        </p>
                        <p className="text-[12px] tracking-[0.2em] uppercase text-[#8A8274]">
                          {t("contact.britto_reads")}
                        </p>
                        <button
                          onClick={reset}
                          className="mt-6 text-[12px] tracking-[0.15em] uppercase text-[#4A4840] hover:text-[#C9A227] transition-colors"
                        >
                          {t("messenger.close")}
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Footer */}
                <div className="px-5 py-3 border-t border-white/[0.04] flex items-center justify-center gap-1.5">
                  <Mail size={10} className="text-[#4A4840]" />
                  <span className="text-[10px] tracking-[0.15em] text-[#4A4840]">
                    {t("messenger.footer")}
                  </span>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}

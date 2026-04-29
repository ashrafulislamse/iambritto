"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ArrowUpRight, Mail, Send, Loader2, Check } from "lucide-react"
import { useLanguage } from "@/lib/i18n"

const SocialIcons: Record<string, React.ReactNode> = {
  YouTube: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
      <path d="M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.38.55A3.02 3.02 0 0 0 .5 6.19 31.7 31.7 0 0 0 0 12a31.7 31.7 0 0 0 .5 5.81 3.02 3.02 0 0 0 2.12 2.14c1.87.55 9.38.55 9.38.55s7.5 0 9.38-.55a3.02 3.02 0 0 0 2.12-2.14A31.7 31.7 0 0 0 24 12a31.7 31.7 0 0 0-.5-5.81ZM9.75 15.02V8.98L15.5 12l-5.75 3.02Z" />
    </svg>
  ),
  Facebook: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073Z" />
    </svg>
  ),
  TikTok: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
      <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07Z" />
    </svg>
  ),
  Instagram: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069ZM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0Zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324ZM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881Z" />
    </svg>
  ),
}

const SOCIALS = [
  { name: "YouTube", handle: "@iambritto", followers: "18K+", url: "https://youtube.com/@iambritto" },
  { name: "Facebook", handle: "iambritto", followers: "25K+", url: "https://facebook.com/md.mehedi.hasan.771674" },
  { name: "TikTok", handle: "@iambritto", followers: "10K+", url: "https://tiktok.com/@iambritto" },
  { name: "Instagram", handle: "@iambritto", followers: "5K+", url: "https://instagram.com/iambritto" },
]

export function Contact() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [message, setMessage] = useState("")
  const [sent, setSent] = useState(false)
  const [sending, setSending] = useState(false)
  const [error, setError] = useState(false)
  const { t } = useLanguage()

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!name || !email || !message) return
    setSending(true)
    setError(false)

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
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

  return (
    <section id="contact" className="relative bg-[#09080A] section-pad overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute bottom-[-200px] left-1/2 -translate-x-1/2 w-[800px] h-[800px] pointer-events-none">
        <div className="absolute inset-0 rounded-full" style={{
          background: "radial-gradient(circle, rgba(201,162,39,0.04) 0%, transparent 60%)"
        }} />
      </div>

      <div className="relative mx-auto max-w-[1400px] px-6 lg:px-10">
        {/* Header */}
        <div className="text-center mb-16 md:mb-20">
          <div className="flex items-center justify-center gap-4 mb-4">
            <span className="w-8 h-px bg-[#C9A227]" />
            <span className="eyebrow">{t("contact.eyebrow")}</span>
            <span className="w-8 h-px bg-[#C9A227]" />
          </div>
          <h2 className="font-display text-[clamp(48px,7vw,96px)] leading-[0.95] tracking-[-0.03em] text-[#EDE8DC] text-shadow-hero">
            {t("contact.title_get")} <span className="italic text-[#C9A227]">{t("contact.title_touch")}</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          {/* ── Left: Contact form ── */}
          <div>
            <p className="eyebrow mb-8 text-[#8A8274]">{t("contact.say_something")}</p>

            <AnimatePresence mode="wait">
              {!sent ? (
                <motion.form
                  key="form"
                  onSubmit={onSubmit}
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-0"
                >
                  {/* Name */}
                  <div className="group py-4 border-b border-white/[0.06] focus-within:border-[#C9A227]/40 transition-colors">
                    <label className="text-[10px] tracking-[0.25em] uppercase text-[#4A4840] block mb-1">
                      {t("contact.your_name")}
                    </label>
                    <input
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                      className="w-full bg-transparent outline-none text-[18px] text-[#EDE8DC] placeholder:text-[#2A2824] font-display"
                      placeholder="—"
                    />
                  </div>

                  {/* Email */}
                  <div className="group py-4 border-b border-white/[0.06] focus-within:border-[#C9A227]/40 transition-colors">
                    <label className="text-[10px] tracking-[0.25em] uppercase text-[#4A4840] block mb-1">
                      {t("messenger.ask_email")}
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="w-full bg-transparent outline-none text-[18px] text-[#EDE8DC] placeholder:text-[#2A2824] font-display"
                      placeholder="—"
                    />
                  </div>

                  {/* Message */}
                  <div className="group py-4 border-b border-white/[0.06] focus-within:border-[#C9A227]/40 transition-colors">
                    <label className="text-[10px] tracking-[0.25em] uppercase text-[#4A4840] block mb-1">
                      {t("contact.your_message")}
                    </label>
                    <textarea
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      required
                      rows={3}
                      className="w-full bg-transparent outline-none text-[18px] text-[#EDE8DC] placeholder:text-[#2A2824] resize-none font-display"
                      placeholder="—"
                    />
                  </div>

                  {error && (
                    <p className="text-[13px] text-red-400 pt-3">{t("contact.error")}</p>
                  )}

                  <div className="pt-8">
                    <button
                      type="submit"
                      disabled={sending}
                      className="btn-gold disabled:opacity-50 disabled:cursor-not-allowed group w-full sm:w-auto"
                    >
                      {sending ? (
                        <Loader2 size={14} className="animate-spin" />
                      ) : (
                        <Send size={14} />
                      )}
                      {sending ? t("contact.sending") : t("contact.send")}
                    </button>
                  </div>
                </motion.form>
              ) : (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="py-12 text-center"
                >
                  <div className="w-16 h-16 rounded-full bg-[#C9A227]/10 border border-[#C9A227]/20 flex items-center justify-center mx-auto mb-6">
                    <Check size={28} className="text-[#C9A227]" />
                  </div>
                  <p className="font-display italic text-[36px] md:text-[48px] text-[#C9A227] leading-tight mb-3">
                    {t("contact.thanks")}
                  </p>
                  <p className="text-[12px] tracking-[0.2em] uppercase text-[#8A8274]">
                    {t("contact.britto_reads")}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* ── Right: Email + Socials ── */}
          <div className="space-y-8">
            {/* Official email card */}
            <div>
              <p className="eyebrow mb-4 text-[#8A8274]">{t("contact.industry")}</p>
              <a
                href="mailto:contact@iambritto.me"
                data-cursor="link"
                className="group block p-6 rounded-xl border border-white/[0.06] hover:border-[#C9A227]/30 transition-all hover:bg-white/[0.02]"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#C9A227]/10 border border-[#C9A227]/20 flex items-center justify-center flex-shrink-0 group-hover:bg-[#C9A227]/20 transition-colors">
                    <Mail size={18} className="text-[#C9A227]" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[10px] tracking-[0.25em] uppercase text-[#4A4840] mb-1">
                      {t("contact.booking_info")}
                    </p>
                    <p className="font-display text-[20px] text-[#EDE8DC] group-hover:text-[#C9A227] transition-colors tracking-[-0.01em]">
                      contact@iambritto.me
                    </p>
                  </div>
                  <ArrowUpRight size={16} className="text-[#4A4840] group-hover:text-[#C9A227] transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 flex-shrink-0" />
                </div>
              </a>
            </div>

            {/* Social links */}
            <div>
              <p className="eyebrow mb-4 text-[#8A8274]">{t("contact.out_there")}</p>
              <div className="space-y-2">
                {SOCIALS.map((s) => (
                  <a
                    key={s.name}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="link"
                    className="group flex items-center gap-4 p-4 rounded-xl border border-white/[0.04] hover:border-[#C9A227]/20 transition-all hover:bg-white/[0.02]"
                  >
                    {/* Icon */}
                    <div className="w-10 h-10 rounded-lg bg-white/[0.03] group-hover:bg-[#C9A227]/10 flex items-center justify-center flex-shrink-0 transition-colors">
                      <span className="text-[#8A8274] group-hover:text-[#C9A227] transition-colors">
                        {SocialIcons[s.name]}
                      </span>
                    </div>

                    {/* Info */}
                    <div className="flex-1 min-w-0">
                      <p className="text-[15px] text-[#EDE8DC] group-hover:text-[#C9A227] transition-colors font-medium">
                        {s.name}
                      </p>
                      <p className="text-[12px] text-[#4A4840]">
                        {s.handle}
                      </p>
                    </div>

                    {/* Followers badge */}
                    <span className="text-[11px] tracking-[0.15em] uppercase text-[#4A4840] group-hover:text-[#8A8274] transition-colors">
                      {s.followers}
                    </span>

                    <ArrowUpRight size={14} className="text-[#4A4840] group-hover:text-[#C9A227] transition-all flex-shrink-0" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

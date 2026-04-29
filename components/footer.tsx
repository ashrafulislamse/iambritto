"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ArrowUpRight } from "lucide-react"
import Image from "next/image"
import { useLanguage } from "@/lib/i18n"

const NAV = [
  { key: "nav.music", href: "#music" },
  { key: "nav.story", href: "#story" },
  { key: "nav.videos", href: "#videos" },
  { key: "nav.about", href: "#about" },
  { key: "nav.contact", href: "#contact" },
]

const SocialIcons: Record<string, React.ReactNode> = {
  YouTube: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-[18px] h-[18px]">
      <path d="M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.38.55A3.02 3.02 0 0 0 .5 6.19 31.7 31.7 0 0 0 0 12a31.7 31.7 0 0 0 .5 5.81 3.02 3.02 0 0 0 2.12 2.14c1.87.55 9.38.55 9.38.55s7.5 0 9.38-.55a3.02 3.02 0 0 0 2.12-2.14A31.7 31.7 0 0 0 24 12a31.7 31.7 0 0 0-.5-5.81ZM9.75 15.02V8.98L15.5 12l-5.75 3.02Z" />
    </svg>
  ),
  Facebook: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-[18px] h-[18px]">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073Z" />
    </svg>
  ),
  TikTok: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-[18px] h-[18px]">
      <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07Z" />
    </svg>
  ),
  Instagram: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-[18px] h-[18px]">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069ZM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0Zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324ZM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881Z" />
    </svg>
  ),
}

const SOCIALS = [
  { name: "YouTube", url: "https://youtube.com/@iambritto" },
  { name: "Facebook", url: "https://facebook.com/md.mehedi.hasan.771674" },
  { name: "TikTok", url: "https://tiktok.com/@iambritto" },
  { name: "Instagram", url: "https://instagram.com/iambritto" },
]

export function Footer({ onSecret }: { onSecret: () => void }) {
  const [hidden, setHidden] = useState(false)
  const { t, language } = useLanguage()

  const trigger = () => {
    setHidden(true)
    onSecret()
    try {
      const Ctx = window.AudioContext || (window as any).webkitAudioContext
      const ctx = new Ctx()
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.type = "sine"
      osc.frequency.value = 392
      gain.gain.setValueAtTime(0, ctx.currentTime)
      gain.gain.linearRampToValueAtTime(0.18, ctx.currentTime + 0.05)
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 2.4)
      osc.connect(gain).connect(ctx.destination)
      osc.start()
      osc.stop(ctx.currentTime + 2.5)
    } catch { /* ignore */ }
    setTimeout(() => setHidden(false), 5000)
  }

  const scrollTop = () => window.scrollTo({ top: 0, behavior: "smooth" })

  return (
    <footer className="relative bg-[#09080A] overflow-hidden">
      {/* ── Top CTA band ── */}
      <div className="relative border-y border-white/[0.06]">
        <div className="absolute inset-0 pointer-events-none" style={{
          background: "radial-gradient(ellipse at 50% 100%, rgba(201,162,39,0.04) 0%, transparent 70%)"
        }} />
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10 py-16 md:py-20">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div>
              <h3 className="font-display italic text-[clamp(32px,5vw,56px)] text-[#EDE8DC] leading-[1.1] tracking-[-0.02em] max-w-[500px]">
                {t("footer.tagline")}
              </h3>
            </div>
            <button
              onClick={scrollTop}
              data-cursor="button"
              className="group flex items-center gap-4 border border-[#C9A227]/30 hover:border-[#C9A227] rounded-full pl-6 pr-4 py-3 transition-all hover:bg-[#C9A227]/5"
            >
              <span className="text-[12px] tracking-[0.2em] uppercase text-[#C9A227]">
                {t("footer.back_top")}
              </span>
              <div className="w-8 h-8 rounded-full border border-[#C9A227]/30 group-hover:border-[#C9A227] flex items-center justify-center transition-all group-hover:bg-[#C9A227] group-hover:-translate-y-0.5">
                <svg width="10" height="10" viewBox="0 0 10 10" fill="none" className="text-[#C9A227] group-hover:text-[#09080A] transition-colors rotate-180">
                  <path d="M5 1V9M5 9L1 5M5 9L9 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* ── Main footer grid ── */}
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10 pt-16 pb-10">
        <div className="grid grid-cols-2 md:grid-cols-12 gap-10 md:gap-8 mb-16">
          {/* Brand */}
          <div className="col-span-2 md:col-span-4">
            <a
              href="#"
              onClick={(e) => { e.preventDefault(); scrollTop() }}
              className="inline-flex items-center gap-3 mb-6 group"
            >
              <div className="relative w-10 h-10 rounded-full overflow-hidden ring-1 ring-[#C9A227]/20 group-hover:ring-[#C9A227]/50 transition-all">
                <Image src="/avatar.png" alt="Britto" fill sizes="40px" className="object-cover" />
              </div>
              <span className="font-display text-[24px] text-[#EDE8DC] group-hover:text-[#C9A227] transition-colors tracking-[-0.02em]">
                {language === "bn" ? "বৃত্ত" : "BRITTO"}<span className="text-[#C9A227]">.</span>
              </span>
            </a>
            <p className="text-[13px] text-[#8A8274] leading-relaxed max-w-[280px]">
              {language === "bn"
                ? "বাংলাদেশের কণ্ঠ। একটি গান, একটি গল্প, একটি স্বপ্ন।"
                : "The voice of Bangladesh. One song, one story, one dream at a time."
              }
            </p>
          </div>

          {/* Navigate */}
          <div className="col-span-1 md:col-span-2 md:col-start-6">
            <p className="text-[10px] tracking-[0.25em] uppercase text-[#4A4840] mb-4">{t("footer.navigate")}</p>
            <ul className="space-y-2.5">
              {NAV.map((n) => (
                <li key={n.href}>
                  <a
                    href={n.href}
                    data-cursor="link"
                    className="text-[14px] text-[#8A8274] hover:text-[#EDE8DC] transition-colors"
                  >
                    {t(n.key)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal & Contact */}
          <div className="col-span-1 md:col-span-2">
            <p className="text-[10px] tracking-[0.25em] uppercase text-[#4A4840] mb-4">{t("footer.legal")}</p>
            <ul className="space-y-2.5 text-[14px]">
              <li><a href="#" data-cursor="link" className="text-[#8A8274] hover:text-[#EDE8DC] transition-colors">{t("footer.privacy")}</a></li>
              <li><a href="#" data-cursor="link" className="text-[#8A8274] hover:text-[#EDE8DC] transition-colors">{t("footer.terms")}</a></li>
              <li>
                <a href="mailto:contact@iambritto.me" data-cursor="link" className="text-[#8A8274] hover:text-[#C9A227] transition-colors">
                  {t("footer.booking")}
                </a>
              </li>
            </ul>
          </div>

          {/* Socials */}
          <div className="col-span-2 md:col-span-4">
            <p className="text-[10px] tracking-[0.25em] uppercase text-[#4A4840] mb-4">{t("footer.connect")}</p>
            <div className="grid grid-cols-2 gap-2">
              {SOCIALS.map((s) => (
                <a
                  key={s.name}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="link"
                  className="group flex items-center gap-3 px-4 py-3 border border-white/[0.04] hover:border-[#C9A227]/30 rounded-lg transition-all hover:bg-white/[0.02]"
                >
                  <span className="text-[#4A4840] group-hover:text-[#C9A227] transition-colors">
                    {SocialIcons[s.name]}
                  </span>
                  <span className="flex-1 text-[13px] text-[#8A8274] group-hover:text-[#EDE8DC] transition-colors">{s.name}</span>
                  <ArrowUpRight size={12} className="text-[#4A4840] group-hover:text-[#C9A227] transition-colors" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* ── Bottom bar ── */}
        <div className="pt-8 border-t border-white/[0.04]">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-[11px] tracking-[0.15em] uppercase text-[#4A4840]">
              {t("footer.copyright")}
              <button
                onClick={trigger}
                aria-label="hidden"
                tabIndex={-1}
                className="inline-block w-3 h-3 align-middle"
                style={{ cursor: "default" }}
              />
            </p>
            <div className="flex items-center gap-2 text-[11px] tracking-[0.15em] uppercase text-[#4A4840]">
              <span>{t("footer.designed_by")}</span>
              <span className="text-[#C9A227]">{t("footer.author")}</span>
            </div>
          </div>
        </div>
      </div>

      {/* ── Massive watermark ── */}
      <div className="absolute inset-x-0 bottom-0 pointer-events-none select-none overflow-hidden">
        <div className="font-display text-[clamp(200px,30vw,550px)] leading-[0.75] text-[#EDE8DC] opacity-[0.015] tracking-[-0.05em] text-center -mb-[0.15em] italic whitespace-nowrap">
          {language === "bn" ? "বৃত্ত" : "Britto"}
        </div>
      </div>

      {/* Hidden track overlay */}
      <AnimatePresence>
        {hidden && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="fixed inset-0 z-[300] bg-[#09080A] flex flex-col items-center justify-center pointer-events-none"
          >
            <motion.p
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="font-display italic text-[#C9A227] text-[clamp(32px,5vw,64px)] mb-4 px-6 text-center"
            >
              {t("easter.found")}
            </motion.p>
            <motion.p
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.8 }}
              className="text-[#8A8274] text-[14px] tracking-[0.25em] uppercase px-6 text-center"
            >
              {t("easter.for_you")}
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </footer>
  )
}

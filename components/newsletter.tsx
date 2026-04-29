"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ArrowRight } from "lucide-react"
import { useLanguage } from "@/lib/i18n"

export function Newsletter() {
  const [email, setEmail] = useState("")
  const [submitted, setSubmitted] = useState(false)
  const [notes, setNotes] = useState<number[]>([])
  const { t } = useLanguage()

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return
    setSubmitted(true)
    // Trigger note particles
    const ids = Array.from({ length: 8 }, (_, i) => Date.now() + i)
    setNotes(ids)
    setTimeout(() => setNotes([]), 1500)
  }

  return (
    <section className="relative section-pad overflow-hidden border-y border-white/[0.06] bg-[#09080A]">
      {/* Subtle texture */}
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle at 25% 50%, #C9A227 0%, transparent 60%), radial-gradient(circle at 75% 50%, #7a6118 0%, transparent 60%)",
        }}
      />

      <div className="relative mx-auto max-w-[900px] px-6 lg:px-10 text-center">
        <p className="eyebrow mb-6">{t("newsletter.eyebrow")}</p>

        <h2 className="font-display italic text-[clamp(40px,6vw,80px)] leading-[1.05] tracking-[-0.01em] text-[#EDE8DC] mb-5">
          {t("newsletter.title")}
        </h2>
        <p className="text-[15px] md:text-[16px] text-[#8A8274] max-w-[480px] mx-auto mb-10 leading-[1.7]">
          {t("newsletter.subtitle")}
          <br className="hidden md:block" />
          {t("newsletter.subtitle2")}
        </p>

        <AnimatePresence mode="wait">
          {!submitted ? (
            <motion.form
              key="form"
              onSubmit={onSubmit}
              initial={{ opacity: 1 }}
              exit={{ opacity: 0, y: -8 }}
              className="relative max-w-[480px] mx-auto"
            >
              <div className="flex border-b border-[#8A8274] focus-within:border-[#C9A227] transition-colors">
                <input
                  type="email"
                  required
                  placeholder={t("newsletter.placeholder")}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  data-cursor="link"
                  className="flex-1 bg-transparent outline-none px-2 py-4 text-[15px] text-[#EDE8DC] placeholder:text-[#4A4840]"
                />
                <button
                  type="submit"
                  data-cursor="button"
                  className="px-3 py-4 text-[#C9A227] hover:text-[#E8BF45] flex items-center gap-2 text-[11px] tracking-[0.25em] uppercase font-medium transition-colors"
                >
                  {t("newsletter.join")}
                  <ArrowRight size={14} />
                </button>
              </div>
              <p className="text-[11px] tracking-[0.15em] text-[#4A4840] mt-3 uppercase">
                {t("newsletter.unsubscribe")}
              </p>
            </motion.form>
          ) : (
            <motion.div
              key="success"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="relative h-[100px]"
            >
              <p className="font-display italic text-[36px] md:text-[48px] text-[#C9A227]">
                {t("newsletter.success")}
              </p>
              <p className="text-[12px] tracking-[0.2em] uppercase text-[#8A8274] mt-3">
                {t("newsletter.success_sub")}
              </p>

              {/* Floating notes */}
              {notes.map((id, i) => (
                <span
                  key={id}
                  className="absolute font-display text-[#C9A227] pointer-events-none text-[28px]"
                  style={{
                    left: `${50 + (Math.random() - 0.5) * 60}%`,
                    bottom: "20%",
                    animation: `float-up ${1 + Math.random() * 0.5}s ease-out forwards`,
                    animationDelay: `${i * 0.05}s`,
                  }}
                >
                  ♪
                </span>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}

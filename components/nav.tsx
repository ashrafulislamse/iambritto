"use client"

import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, X, Globe } from "lucide-react"
import { useLanguage } from "@/lib/i18n"

const LINKS = [
  { key: "nav.music", href: "#music" },
  { key: "nav.story", href: "#story" },
  { key: "nav.videos", href: "#videos" },
  { key: "nav.about", href: "#about" },
  { key: "nav.contact", href: "#contact" },
]

export function Nav({ revealed }: { revealed: boolean }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { t, language, toggleLanguage } = useLanguage()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <>
      <motion.header
        initial={{ y: -40, opacity: 0 }}
        animate={revealed ? { y: 0, opacity: 1 } : { y: -40, opacity: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[rgba(9,8,10,0.78)] backdrop-blur-xl border-b border-white/[0.06]"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10 h-[68px] flex items-center justify-between">
          <a
            href="#"
            data-cursor="link"
            className="font-display text-[22px] tracking-[-0.02em] text-[#EDE8DC] hover:text-[#C9A227] transition-colors"
          >
            {language === "bn" ? "বৃত্ত" : "BRITTO"}
            <span className="text-[#C9A227] ml-0.5">.</span>
          </a>

          <nav className="hidden md:flex items-center gap-9">
            {LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                data-cursor="link"
                className="group relative text-[12px] uppercase tracking-[0.22em] text-[#8A8274] hover:text-[#EDE8DC] transition-colors duration-200"
              >
                {t(link.key)}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-[#C9A227] transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            {/* Language Toggle */}
            <button
              onClick={toggleLanguage}
              data-cursor="link"
              className="flex items-center gap-1.5 text-[11px] tracking-[0.18em] uppercase text-[#8A8274] hover:text-[#C9A227] transition-colors px-3 py-2 border border-white/[0.06] hover:border-[#C9A227]/30 rounded-full"
              aria-label="Toggle language"
            >
              <Globe size={12} />
              <span>{language === "en" ? "বাং" : "EN"}</span>
            </button>

            <a
              href="#music"
              data-cursor="button"
              className="btn-gold text-[11px] tracking-[0.18em] uppercase px-5 py-2.5"
            >
              {t("nav.listen")}
            </a>
          </div>

          <div className="flex md:hidden items-center gap-2">
            {/* Mobile language toggle */}
            <button
              onClick={toggleLanguage}
              data-cursor="link"
              className="text-[#8A8274] p-2 text-[10px] tracking-[0.15em] uppercase"
              aria-label="Toggle language"
            >
              {language === "en" ? "বাং" : "EN"}
            </button>
            <button
              onClick={() => setOpen(true)}
              className="text-[#EDE8DC] p-2"
              aria-label="Open menu"
              data-cursor="link"
            >
              <Menu size={22} />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[100] bg-[#09080A] flex flex-col"
          >
            <div className="flex justify-between items-center h-[68px] px-6">
              <a
                href="#"
                onClick={() => setOpen(false)}
                className="font-display text-[22px] text-[#EDE8DC]"
              >
                BRITTO<span className="text-[#C9A227]">.</span>
              </a>
              <div className="flex items-center gap-3">
                <button
                  onClick={toggleLanguage}
                  className="text-[#8A8274] text-[11px] tracking-[0.15em] uppercase px-3 py-1.5 border border-white/[0.06] rounded-full"
                >
                  {language === "en" ? "বাংলা" : "English"}
                </button>
                <button
                  onClick={() => setOpen(false)}
                  className="text-[#EDE8DC] p-2"
                  aria-label="Close menu"
                >
                  <X size={22} />
                </button>
              </div>
            </div>
            <nav className="flex-1 flex flex-col justify-center items-start px-8 gap-6">
              {LINKS.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + i * 0.07, duration: 0.5 }}
                  className="font-display text-[clamp(48px,12vw,84px)] leading-[1.05] text-[#EDE8DC] hover:text-[#C9A227] transition-colors italic"
                >
                  {t(link.key)}
                </motion.a>
              ))}
            </nav>
            <div className="px-8 pb-12">
              <a href="#music" onClick={() => setOpen(false)} className="btn-gold w-full justify-center">
                {t("hero.listen")}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

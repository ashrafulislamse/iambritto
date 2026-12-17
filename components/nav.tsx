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

  // Lock body scroll when menu is open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = ""
    }
    return () => { document.body.style.overflow = "" }
  }, [open])

  const logoText = language === "bn" ? "বৃত্ত" : "BRITTO"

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
          {/* Logo */}
          <a
            href="#"
            data-cursor="link"
            className="font-display text-[22px] tracking-[-0.02em] text-[#EDE8DC] hover:text-[#C9A227] transition-colors z-10"
          >
            {logoText}
            <span className="text-[#C9A227] ml-0.5">.</span>
          </a>

          {/* Desktop nav — hidden below lg */}
          <nav className="hidden lg:flex items-center gap-9">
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

          {/* Desktop actions — hidden below lg */}
          <div className="hidden lg:flex items-center gap-3">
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

          {/* Mobile hamburger — visible below lg */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={toggleLanguage}
              data-cursor="link"
              className="flex items-center gap-1 text-[#8A8274] hover:text-[#C9A227] transition-colors px-2.5 py-2 border border-white/[0.06] rounded-full"
              aria-label="Toggle language"
            >
              <Globe size={13} />
              <span className="text-[10px] tracking-[0.15em] uppercase">{language === "en" ? "বাং" : "EN"}</span>
            </button>
            <button
              onClick={() => setOpen(true)}
              className="text-[#EDE8DC] p-2 hover:text-[#C9A227] transition-colors"
              aria-label="Open menu"
              data-cursor="link"
            >
              <Menu size={24} />
            </button>
          </div>
        </div>
      </motion.header>

      {/* ── Fullscreen mobile menu ── */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[200] bg-[#09080A] flex flex-col"
          >
            {/* Top bar */}
            <div className="flex justify-between items-center h-[68px] px-6 border-b border-white/[0.04] flex-shrink-0">
              <a
                href="#"
                onClick={() => setOpen(false)}
                className="font-display text-[22px] text-[#EDE8DC]"
              >
                {logoText}<span className="text-[#C9A227]">.</span>
              </a>
              <div className="flex items-center gap-3">
                <button
                  onClick={toggleLanguage}
                  className="text-[#8A8274] hover:text-[#C9A227] text-[11px] tracking-[0.15em] uppercase px-3 py-1.5 border border-white/[0.06] hover:border-[#C9A227]/30 rounded-full transition-colors"
                >
                  {language === "en" ? "বাংলা" : "English"}
                </button>
                <button
                  onClick={() => setOpen(false)}
                  className="text-[#EDE8DC] hover:text-[#C9A227] p-2 transition-colors"
                  aria-label="Close menu"
                >
                  <X size={24} />
                </button>
              </div>
            </div>

            {/* Nav links */}
            <nav className="flex-1 flex flex-col justify-center items-start px-8 gap-2 overflow-y-auto">
              {LINKS.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 + i * 0.06, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="group font-display text-[clamp(40px,11vw,72px)] leading-[1.15] text-[#EDE8DC] hover:text-[#C9A227] transition-colors italic py-1"
                >
                  <span className="inline-flex items-center gap-4">
                    <span className="text-[10px] font-sans not-italic tracking-[0.2em] uppercase text-[#4A4840] group-hover:text-[#C9A227] transition-colors w-6">
                      0{i + 1}
                    </span>
                    {t(link.key)}
                  </span>
                </motion.a>
              ))}
            </nav>

            {/* Bottom CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.4 }}
              className="px-8 pb-8 pt-4 border-t border-white/[0.04] flex-shrink-0"
            >
              <a
                href="#music"
                onClick={() => setOpen(false)}
                className="btn-gold w-full justify-center text-[13px] tracking-[0.15em] uppercase py-4"
              >
                {t("nav.listen")}
              </a>
              <p className="text-center text-[10px] tracking-[0.2em] uppercase text-[#4A4840] mt-4">
                iambritto.me
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

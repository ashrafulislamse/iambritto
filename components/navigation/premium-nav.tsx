"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { useLanguage } from "@/lib/i18n"
import { cn } from "@/lib/utils"

const navLinks = [
  { href: "/music", key: "nav.music" },
  { href: "/shows", key: "nav.shows" },
  { href: "/about", key: "nav.about" },
  { href: "/contact", key: "nav.contact" },
]

export function PremiumNav() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileOpen, setIsMobileOpen] = useState(false)
  const pathname = usePathname()
  const { t, language, toggleLanguage } = useLanguage()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileOpen(false)
  }, [pathname])

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
          isScrolled ? "nav-glass py-4" : "bg-transparent py-6"
        )}
      >
        <nav className="mx-auto max-w-7xl px-6 flex items-center justify-between">
          {/* Logo */}
          <Link 
            href="/" 
            className="group flex items-center gap-3"
          >
            <div className="relative w-10 h-10">
              {/* Custom B Monogram */}
              <svg viewBox="0 0 40 40" className="w-full h-full">
                <circle 
                  cx="20" 
                  cy="20" 
                  r="19" 
                  fill="none" 
                  stroke="currentColor" 
                  strokeWidth="1"
                  className="text-[var(--gold)] opacity-60"
                />
                <text 
                  x="50%" 
                  y="54%" 
                  textAnchor="middle" 
                  dominantBaseline="middle"
                  className="fill-[var(--gold)] font-serif text-xl font-semibold italic"
                >
                  B
                </text>
              </svg>
            </div>
            <span className="font-serif text-xl italic text-[var(--warm-white)] tracking-wide group-hover:text-[var(--gold)] transition-colors duration-300">
              Britto
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "gold-underline text-sm tracking-widest uppercase transition-colors duration-300",
                  pathname === link.href
                    ? "text-[var(--gold)]"
                    : "text-[var(--warm-gray)] hover:text-[var(--warm-white)]"
                )}
              >
                {t(link.key)}
              </Link>
            ))}
          </div>

          {/* Language Toggle + Mobile Menu Button */}
          <div className="flex items-center gap-4">
            {/* Language Toggle */}
            <button
              onClick={toggleLanguage}
              className="px-3 py-1.5 text-xs tracking-wider uppercase border border-[var(--gold)]/30 rounded-full text-[var(--gold)] hover:bg-[var(--gold)]/10 transition-all duration-300"
            >
              {language === "en" ? "বাং" : "EN"}
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileOpen(!isMobileOpen)}
              className="md:hidden relative w-8 h-8 flex items-center justify-center"
              aria-label="Toggle menu"
            >
              <div className="relative w-6 h-4">
                <span 
                  className={cn(
                    "absolute left-0 w-full h-px bg-[var(--warm-white)] transition-all duration-300",
                    isMobileOpen ? "top-1/2 -translate-y-1/2 rotate-45" : "top-0"
                  )}
                />
                <span 
                  className={cn(
                    "absolute left-0 top-1/2 -translate-y-1/2 w-full h-px bg-[var(--warm-white)] transition-opacity duration-300",
                    isMobileOpen ? "opacity-0" : "opacity-100"
                  )}
                />
                <span 
                  className={cn(
                    "absolute left-0 w-full h-px bg-[var(--warm-white)] transition-all duration-300",
                    isMobileOpen ? "top-1/2 -translate-y-1/2 -rotate-45" : "bottom-0"
                  )}
                />
              </div>
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-[var(--charcoal)]/98 backdrop-blur-xl md:hidden"
          >
            <motion.nav
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="h-full flex flex-col items-center justify-center gap-8"
            >
              {navLinks.map((link, index) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 + index * 0.1 }}
                >
                  <Link
                    href={link.href}
                    className={cn(
                      "font-serif text-4xl italic tracking-wide transition-colors duration-300",
                      pathname === link.href
                        ? "text-[var(--gold)]"
                        : "text-[var(--warm-white)] hover:text-[var(--gold)]"
                    )}
                  >
                    {t(link.key)}
                  </Link>
                </motion.div>
              ))}
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

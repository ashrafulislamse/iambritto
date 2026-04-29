"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { useLanguage } from "@/lib/i18n"
import { Heart } from "lucide-react"

const footerLinks = {
  music: [
    { name: { en: "Spotify", bn: "স্পটিফাই" }, href: "#" },
    { name: { en: "Apple Music", bn: "অ্যাপল মিউজিক" }, href: "#" },
    { name: { en: "YouTube", bn: "ইউটিউব" }, href: "#" },
    { name: { en: "SoundCloud", bn: "সাউন্ডক্লাউড" }, href: "#" },
  ],
  connect: [
    { name: { en: "Instagram", bn: "ইনস্টাগ্রাম" }, href: "#" },
    { name: { en: "TikTok", bn: "টিকটক" }, href: "#" },
    { name: { en: "X / Twitter", bn: "এক্স / টুইটার" }, href: "#" },
    { name: { en: "Facebook", bn: "ফেসবুক" }, href: "#" },
  ],
  legal: [
    { name: { en: "Privacy Policy", bn: "গোপনীয়তা নীতি" }, href: "#" },
    { name: { en: "Terms of Use", bn: "ব্যবহারের শর্তাবলী" }, href: "#" },
    { name: { en: "Press Kit", bn: "প্রেস কিট" }, href: "#" },
  ],
}

export function FooterSection() {
  const { t, language } = useLanguage()
  const currentYear = new Date().getFullYear()

  return (
    <footer className="relative py-20 bg-[var(--surface)]">
      {/* Top Border */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[var(--gold)]/20 to-transparent" />

      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-16">
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="inline-block">
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="font-serif text-3xl italic text-[var(--warm-white)]"
              >
                Britto
              </motion.div>
            </Link>
            <p className={`mt-4 text-sm text-[var(--warm-gray)] leading-relaxed ${language === 'bn' ? 'font-[var(--font-bengali)]' : ''}`}>
              {language === 'bn' 
                ? 'যেখানে অন্ধকার নীরব হয়।'
                : 'Where the dark goes quiet.'
              }
            </p>
          </div>

          {/* Music Links */}
          <div>
            <h3 className={`text-xs tracking-[0.2em] uppercase text-[var(--gold)] mb-4 ${language === 'bn' ? 'font-[var(--font-bengali)]' : ''}`}>
              {language === 'bn' ? 'সঙ্গীত' : 'Music'}
            </h3>
            <ul className="space-y-3">
              {footerLinks.music.map((link) => (
                <li key={link.name.en}>
                  <a
                    href={link.href}
                    className={`text-sm text-[var(--warm-gray)] hover:text-[var(--warm-white)] transition-colors gold-underline ${language === 'bn' ? 'font-[var(--font-bengali)]' : ''}`}
                  >
                    {language === 'bn' ? link.name.bn : link.name.en}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect Links */}
          <div>
            <h3 className={`text-xs tracking-[0.2em] uppercase text-[var(--gold)] mb-4 ${language === 'bn' ? 'font-[var(--font-bengali)]' : ''}`}>
              {language === 'bn' ? 'সংযোগ' : 'Connect'}
            </h3>
            <ul className="space-y-3">
              {footerLinks.connect.map((link) => (
                <li key={link.name.en}>
                  <a
                    href={link.href}
                    className={`text-sm text-[var(--warm-gray)] hover:text-[var(--warm-white)] transition-colors gold-underline ${language === 'bn' ? 'font-[var(--font-bengali)]' : ''}`}
                  >
                    {language === 'bn' ? link.name.bn : link.name.en}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h3 className={`text-xs tracking-[0.2em] uppercase text-[var(--gold)] mb-4 ${language === 'bn' ? 'font-[var(--font-bengali)]' : ''}`}>
              {language === 'bn' ? 'আইনি' : 'Legal'}
            </h3>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.name.en}>
                  <a
                    href={link.href}
                    className={`text-sm text-[var(--warm-gray)] hover:text-[var(--warm-white)] transition-colors gold-underline ${language === 'bn' ? 'font-[var(--font-bengali)]' : ''}`}
                  >
                    {language === 'bn' ? link.name.bn : link.name.en}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-[var(--warm-white)]/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className={`text-xs text-[var(--warm-gray)] ${language === 'bn' ? 'font-[var(--font-bengali)]' : ''}`}>
            &copy; {currentYear} Britto. {t("footer.rights")}
          </p>
          <p className={`flex items-center gap-1.5 text-xs text-[var(--warm-gray)] ${language === 'bn' ? 'font-[var(--font-bengali)]' : ''}`}>
            {t("footer.made_with")}
            <Heart className="w-3 h-3 text-[var(--gold)] fill-[var(--gold)]" />
            {language === 'bn' ? 'বাংলাদেশ থেকে' : 'from Bangladesh'}
          </p>
        </div>
      </div>
    </footer>
  )
}

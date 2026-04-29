"use client"

import { motion, AnimatePresence } from "framer-motion"
import { useState } from "react"
import { useLanguage } from "@/lib/i18n"
import { Mail, Music2, Check } from "lucide-react"

export function NewsletterSection() {
  const { t, language } = useLanguage()
  const [email, setEmail] = useState("")
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return

    setIsSubmitting(true)
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    setIsSubmitting(false)
    setIsSubmitted(true)
  }

  return (
    <section className="relative py-32 overflow-hidden">
      {/* Warm Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[var(--surface)] via-[var(--surface-elevated)] to-[var(--surface)]" />
      
      {/* Grain Texture */}
      <div 
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Decorative Elements */}
      <div className="absolute top-20 left-20 w-64 h-64 rounded-full bg-[var(--gold)]/5 blur-3xl" />
      <div className="absolute bottom-20 right-20 w-96 h-96 rounded-full bg-[var(--gold)]/3 blur-3xl" />

      <div className="relative mx-auto max-w-3xl px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          {/* Icon */}
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full border border-[var(--gold)]/30 bg-[var(--gold)]/5">
            <Mail className="w-7 h-7 text-[var(--gold)]" />
          </div>

          {/* Title */}
          <h2 className={`font-serif text-4xl md:text-5xl lg:text-6xl italic text-[var(--warm-white)] ${language === 'bn' ? 'font-[var(--font-bengali-serif)]' : ''}`}>
            {t("newsletter.title")}
          </h2>

          {/* Subtitle */}
          <p className={`text-lg text-[var(--warm-gray)] max-w-md mx-auto ${language === 'bn' ? 'font-[var(--font-bengali)]' : ''}`}>
            {t("newsletter.subtitle")}
          </p>

          {/* Form */}
          <AnimatePresence mode="wait">
            {!isSubmitted ? (
              <motion.form
                key="form"
                initial={{ opacity: 1 }}
                exit={{ opacity: 0, y: -20 }}
                onSubmit={handleSubmit}
                className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto"
              >
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t("newsletter.placeholder")}
                  required
                  className={`flex-1 px-6 py-4 bg-[var(--charcoal)]/50 border border-[var(--warm-white)]/10 rounded-full text-[var(--warm-white)] placeholder:text-[var(--warm-gray)] focus:border-[var(--gold)] focus:outline-none focus:ring-2 focus:ring-[var(--gold)]/20 transition-all ${language === 'bn' ? 'font-[var(--font-bengali)]' : ''}`}
                />
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`px-8 py-4 bg-[var(--gold)] text-[var(--charcoal)] rounded-full font-medium tracking-wider hover:bg-[var(--gold-light)] disabled:opacity-50 transition-all duration-300 ${language === 'bn' ? 'font-[var(--font-bengali)]' : ''}`}
                >
                  {isSubmitting ? "..." : t("newsletter.join")}
                </button>
              </motion.form>
            ) : (
              <motion.div
                key="success"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="relative"
              >
                {/* Floating Notes Animation */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  {[...Array(5)].map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 1, y: 0, x: (i - 2) * 30 }}
                      animate={{ opacity: 0, y: -60 }}
                      transition={{ delay: i * 0.1, duration: 0.8 }}
                      className="absolute"
                    >
                      <Music2 className="w-6 h-6 text-[var(--gold)]" />
                    </motion.div>
                  ))}
                </div>

                <div className="flex items-center justify-center gap-3 py-4">
                  <div className="w-10 h-10 rounded-full bg-[var(--gold)] flex items-center justify-center">
                    <Check className="w-5 h-5 text-[var(--charcoal)]" />
                  </div>
                  <span className={`text-xl text-[var(--gold)] ${language === 'bn' ? 'font-[var(--font-bengali)]' : ''}`}>
                    {t("newsletter.success")}
                  </span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Privacy Note */}
          <p className="text-xs text-[var(--warm-gray)]/60">
            {language === 'bn' 
              ? 'আমরা আপনার গোপনীয়তাকে সম্মান করি। যেকোনো সময় আনসাবস্ক্রাইব করুন।'
              : 'We respect your privacy. Unsubscribe at any time.'
            }
          </p>
        </motion.div>
      </div>
    </section>
  )
}

"use client"

import { motion } from "framer-motion"
import { useState } from "react"
import { useLanguage } from "@/lib/i18n"
import { Mail, Download, ExternalLink, Send } from "lucide-react"

const socialLinks = [
  { name: "Instagram", url: "#", followers: "2.1M", icon: "IG" },
  { name: "TikTok", url: "#", followers: "1.8M", icon: "TT" },
  { name: "Spotify", url: "#", followers: "2.4M", icon: "SP" },
  { name: "YouTube", url: "#", followers: "890K", icon: "YT" },
  { name: "X", url: "#", followers: "456K", icon: "X" },
  { name: "Facebook", url: "#", followers: "1.2M", icon: "FB" },
]

export function ContactSection() {
  const { t, language } = useLanguage()
  const [formData, setFormData] = useState({ name: "", message: "" })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    await new Promise(resolve => setTimeout(resolve, 1000))
    setIsSubmitting(false)
    setFormData({ name: "", message: "" })
  }

  return (
    <section className="relative py-32 bg-[var(--charcoal)]">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Industry Contact */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="space-y-10"
          >
            <div>
              <span className="text-xs tracking-[0.3em] uppercase text-[var(--gold)]">
                {t("contact.industry")}
              </span>
              <h2 className={`mt-4 font-serif text-4xl md:text-5xl italic text-[var(--warm-white)] ${language === 'bn' ? 'font-[var(--font-bengali-serif)]' : ''}`}>
                {language === 'bn' ? 'যোগাযোগ করুন' : 'Get in Touch'}
              </h2>
            </div>

            {/* Contact Cards */}
            <div className="space-y-4">
              {/* Booking */}
              <a
                href="mailto:booking@iambritto.me"
                className="group flex items-center justify-between p-6 bg-[var(--surface)] rounded-lg border border-[var(--warm-white)]/5 hover:border-[var(--gold)]/30 transition-all duration-300"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-[var(--gold)]/10 flex items-center justify-center">
                    <Mail className="w-5 h-5 text-[var(--gold)]" />
                  </div>
                  <div>
                    <h3 className={`font-medium text-[var(--warm-white)] ${language === 'bn' ? 'font-[var(--font-bengali)]' : ''}`}>
                      {t("contact.booking")}
                    </h3>
                    <p className="text-sm text-[var(--warm-gray)]">booking@iambritto.me</p>
                  </div>
                </div>
                <ExternalLink className="w-5 h-5 text-[var(--warm-gray)] group-hover:text-[var(--gold)] transition-colors" />
              </a>

              {/* Press Kit */}
              <a
                href="#"
                className="group flex items-center justify-between p-6 bg-[var(--surface)] rounded-lg border border-[var(--warm-white)]/5 hover:border-[var(--gold)]/30 transition-all duration-300"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-[var(--gold)]/10 flex items-center justify-center">
                    <Download className="w-5 h-5 text-[var(--gold)]" />
                  </div>
                  <div>
                    <h3 className={`font-medium text-[var(--warm-white)] ${language === 'bn' ? 'font-[var(--font-bengali)]' : ''}`}>
                      {t("contact.press")}
                    </h3>
                    <p className="text-sm text-[var(--warm-gray)]">
                      {language === 'bn' ? 'ডাউনলোড করুন (PDF, 4.2MB)' : 'Download (PDF, 4.2MB)'}
                    </p>
                  </div>
                </div>
                <ExternalLink className="w-5 h-5 text-[var(--warm-gray)] group-hover:text-[var(--gold)] transition-colors" />
              </a>

              {/* Management */}
              <a
                href="mailto:management@iambritto.me"
                className="group flex items-center justify-between p-6 bg-[var(--surface)] rounded-lg border border-[var(--warm-white)]/5 hover:border-[var(--gold)]/30 transition-all duration-300"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-[var(--gold)]/10 flex items-center justify-center">
                    <Mail className="w-5 h-5 text-[var(--gold)]" />
                  </div>
                  <div>
                    <h3 className={`font-medium text-[var(--warm-white)] ${language === 'bn' ? 'font-[var(--font-bengali)]' : ''}`}>
                      {t("contact.management")}
                    </h3>
                    <p className="text-sm text-[var(--warm-gray)]">management@iambritto.me</p>
                  </div>
                </div>
                <ExternalLink className="w-5 h-5 text-[var(--warm-gray)] group-hover:text-[var(--gold)] transition-colors" />
              </a>
            </div>
          </motion.div>

          {/* Fans Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-10"
          >
            <div>
              <span className="text-xs tracking-[0.3em] uppercase text-[var(--gold)]">
                {t("contact.fans")}
              </span>
              <h2 className={`mt-4 font-serif text-4xl md:text-5xl italic text-[var(--warm-white)] ${language === 'bn' ? 'font-[var(--font-bengali-serif)]' : ''}`}>
                {language === 'bn' ? 'অনুসরণ করুন' : 'Follow Along'}
              </h2>
            </div>

            {/* Social Grid */}
            <div className="grid grid-cols-3 gap-3">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={social.name}
                  href={social.url}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 * index }}
                  className="group relative p-6 bg-[var(--surface)] rounded-lg border border-[var(--warm-white)]/5 hover:border-[var(--gold)]/30 text-center transition-all duration-300"
                >
                  <div className="text-2xl font-mono text-[var(--warm-white)] group-hover:text-[var(--gold)] transition-colors">
                    {social.icon}
                  </div>
                  <div className="mt-2 text-xs text-[var(--warm-gray)] opacity-0 group-hover:opacity-100 transition-opacity">
                    {social.followers}
                  </div>
                </motion.a>
              ))}
            </div>

            {/* Fan Message Form */}
            <div className="mt-8 p-6 bg-[var(--surface)] rounded-lg border border-[var(--warm-white)]/5">
              <h3 className={`text-lg font-medium text-[var(--warm-white)] mb-4 ${language === 'bn' ? 'font-[var(--font-bengali)]' : ''}`}>
                {t("contact.say_something")}
              </h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder={t("contact.name")}
                  className={`w-full px-4 py-3 bg-[var(--charcoal)] border border-[var(--warm-white)]/10 rounded-lg text-[var(--warm-white)] placeholder:text-[var(--warm-gray)] focus:border-[var(--gold)] focus:outline-none transition-colors ${language === 'bn' ? 'font-[var(--font-bengali)]' : ''}`}
                />
                <textarea
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder={t("contact.message")}
                  rows={3}
                  className={`w-full px-4 py-3 bg-[var(--charcoal)] border border-[var(--warm-white)]/10 rounded-lg text-[var(--warm-white)] placeholder:text-[var(--warm-gray)] focus:border-[var(--gold)] focus:outline-none resize-none transition-colors ${language === 'bn' ? 'font-[var(--font-bengali)]' : ''}`}
                />
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full flex items-center justify-center gap-2 px-6 py-3 bg-[var(--gold)] text-[var(--charcoal)] rounded-lg font-medium hover:bg-[var(--gold-light)] disabled:opacity-50 transition-all ${language === 'bn' ? 'font-[var(--font-bengali)]' : ''}`}
                >
                  <Send className="w-4 h-4" />
                  {t("contact.send")}
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

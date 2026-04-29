"use client"

import { motion } from "framer-motion"
import { useLanguage } from "@/lib/i18n"
import { MapPin, Calendar, ExternalLink } from "lucide-react"
import { useState } from "react"

const tourDates = [
  {
    id: 1,
    date: "2024-12-15",
    venue: "Madison Square Garden",
    city: "New York, NY",
    cityBn: "নিউ ইয়র্ক",
    country: "USA",
    soldPercent: 92,
    status: "available" as const,
  },
  {
    id: 2,
    date: "2024-12-20",
    venue: "O2 Arena",
    city: "London",
    cityBn: "লন্ডন",
    country: "UK",
    soldPercent: 100,
    status: "sold_out" as const,
  },
  {
    id: 3,
    date: "2025-01-05",
    venue: "Accor Arena",
    city: "Paris",
    cityBn: "প্যারিস",
    country: "France",
    soldPercent: 78,
    status: "available" as const,
  },
  {
    id: 4,
    date: "2025-01-15",
    venue: "Nippon Budokan",
    city: "Tokyo",
    cityBn: "টোকিও",
    country: "Japan",
    soldPercent: 65,
    status: "available" as const,
  },
  {
    id: 5,
    date: "2025-02-01",
    venue: "Bangladesh National Stadium",
    city: "Dhaka",
    cityBn: "ঢাকা",
    country: "Bangladesh",
    soldPercent: 45,
    status: "available" as const,
  },
]

function formatDate(dateStr: string, language: "en" | "bn") {
  const date = new Date(dateStr)
  const day = date.getDate()
  const month = date.toLocaleDateString(language === 'bn' ? 'bn-BD' : 'en-US', { month: 'short' })
  return { day, month }
}

export function TourSection() {
  const { t, language } = useLanguage()
  const [notifyEmail, setNotifyEmail] = useState<number | null>(null)

  return (
    <section className="relative py-32 bg-[var(--charcoal)]">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, var(--warm-white) 1px, transparent 0)`,
          backgroundSize: '48px 48px'
        }} />
      </div>

      <div className="relative mx-auto max-w-5xl px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-xs tracking-[0.3em] uppercase text-[var(--gold)]">
            Live
          </span>
          <h2 className={`mt-4 font-serif text-5xl md:text-6xl italic text-[var(--warm-white)] ${language === 'bn' ? 'font-[var(--font-bengali-serif)]' : ''}`}>
            {t("tour.upcoming")}
          </h2>
        </motion.div>

        {/* Tour Dates List */}
        <div className="space-y-4">
          {tourDates.map((show, index) => {
            const { day, month } = formatDate(show.date, language)
            const isSoldOut = show.status === "sold_out"
            
            return (
              <motion.div
                key={show.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`group relative overflow-hidden rounded-lg border transition-all duration-300 ${
                  isSoldOut 
                    ? 'border-[var(--warm-white)]/5 bg-[var(--surface)]/30' 
                    : 'border-[var(--warm-white)]/10 bg-[var(--surface)] hover:border-[var(--gold)]/30'
                }`}
              >
                {/* Background Image (Subtle) */}
                <div 
                  className="absolute inset-0 opacity-5 group-hover:opacity-10 transition-opacity duration-500"
                  style={{
                    backgroundImage: `url('https://images.unsplash.com/photo-1501612780327-45045538702b?q=80&w=1200&auto=format&fit=crop')`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                  }}
                />

                <div className="relative p-6 md:p-8 flex flex-col md:flex-row md:items-center gap-6">
                  {/* Date */}
                  <div className={`flex-shrink-0 text-center md:w-24 ${isSoldOut ? 'opacity-50' : ''}`}>
                    <div className="font-serif text-4xl md:text-5xl italic text-[var(--gold)]">
                      {day}
                    </div>
                    <div className="text-sm uppercase tracking-wider text-[var(--warm-gray)]">
                      {month}
                    </div>
                  </div>

                  {/* Divider */}
                  <div className="hidden md:block w-px h-16 bg-[var(--warm-white)]/10" />

                  {/* Venue Info */}
                  <div className={`flex-1 space-y-2 ${isSoldOut ? 'opacity-50' : ''}`}>
                    <h3 className={`font-serif text-xl md:text-2xl italic ${isSoldOut ? 'line-through text-[var(--warm-gray)]' : 'text-[var(--warm-white)]'}`}>
                      {show.venue}
                    </h3>
                    <div className="flex items-center gap-2 text-[var(--warm-gray)]">
                      <MapPin className="w-4 h-4" />
                      <span className={language === 'bn' ? 'font-[var(--font-bengali)]' : ''}>
                        {language === 'bn' ? show.cityBn : show.city}, {show.country}
                      </span>
                    </div>
                  </div>

                  {/* Progress & CTA */}
                  <div className="flex flex-col md:items-end gap-3">
                    {/* Sold Progress */}
                    <div className="flex items-center gap-3">
                      <div className="w-24 h-1.5 bg-[var(--warm-white)]/10 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-[var(--gold)] rounded-full progress-fill"
                          style={{ width: `${show.soldPercent}%` }}
                        />
                      </div>
                      <span className={`text-sm font-mono ${isSoldOut ? 'text-[var(--warm-gray)]' : 'text-[var(--gold)]'}`}>
                        {show.soldPercent}% {t("tour.sold")}
                      </span>
                    </div>

                    {/* CTA Button */}
                    {isSoldOut ? (
                      <button
                        onClick={() => setNotifyEmail(notifyEmail === show.id ? null : show.id)}
                        className={`px-6 py-2.5 rounded-full text-sm tracking-wider transition-all duration-300 ${
                          notifyEmail === show.id
                            ? 'bg-[var(--gold)] text-[var(--charcoal)]'
                            : 'border border-[var(--warm-white)]/20 text-[var(--warm-gray)] hover:border-[var(--gold)] hover:text-[var(--gold)]'
                        }`}
                      >
                        <span className={language === 'bn' ? 'font-[var(--font-bengali)]' : ''}>
                          {isSoldOut ? t("tour.notify") : t("tour.sold_out")}
                        </span>
                      </button>
                    ) : (
                      <a
                        href="#"
                        className="group/btn inline-flex items-center gap-2 px-6 py-2.5 bg-[var(--gold)] text-[var(--charcoal)] rounded-full text-sm font-medium tracking-wider hover:bg-[var(--gold-light)] transition-all duration-300"
                      >
                        <span className={language === 'bn' ? 'font-[var(--font-bengali)]' : ''}>
                          {t("tour.tickets")}
                        </span>
                        <ExternalLink className="w-4 h-4 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                      </a>
                    )}
                  </div>
                </div>

                {/* Notify Me Input */}
                {notifyEmail === show.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="border-t border-[var(--warm-white)]/10 p-4 bg-[var(--surface-elevated)]"
                  >
                    <form className="flex gap-3 max-w-md mx-auto">
                      <input
                        type="email"
                        placeholder={t("newsletter.placeholder")}
                        className="flex-1 px-4 py-2 bg-transparent border border-[var(--warm-white)]/20 rounded-full text-[var(--warm-white)] placeholder:text-[var(--warm-gray)] focus:border-[var(--gold)] focus:outline-none transition-colors"
                      />
                      <button
                        type="submit"
                        className="px-6 py-2 bg-[var(--gold)] text-[var(--charcoal)] rounded-full text-sm font-medium hover:bg-[var(--gold-light)] transition-colors"
                      >
                        {t("newsletter.join")}
                      </button>
                    </form>
                  </motion.div>
                )}
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

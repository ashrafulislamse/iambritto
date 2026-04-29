"use client"

import { motion } from "framer-motion"
import { MapPin, ArrowUpRight, Calendar } from "lucide-react"
import { useLanguage } from "@/lib/i18n"

const SHOWS = [
  {
    date: "MAR 15",
    year: "2026",
    city: "Dhaka",
    venue: "Bangladesh Shilpakala Academy",
    status: "past",
    type: "concert",
  },
  {
    date: "APR 02",
    year: "2026",
    city: "Chittagong",
    venue: "Muslim Hall Auditorium",
    status: "past",
    type: "acoustic",
  },
  {
    date: "APR 20",
    year: "2026",
    city: "Dhaka",
    venue: "Charukola, DU Campus",
    status: "past",
    type: "open-air",
  },
  {
    date: "MAY 10",
    year: "2026",
    city: "Sylhet",
    venue: "Osmani Memorial Hall",
    status: "free",
    type: "concert",
  },
  {
    date: "JUN 07",
    year: "2026",
    city: "Dhaka",
    venue: "Army Stadium",
    status: "upcoming",
    type: "festival",
  },
  {
    date: "JUL 19",
    year: "2026",
    city: "Rajshahi",
    venue: "Shaheed Shamsuzzoha Hall",
    status: "upcoming",
    type: "concert",
  },
  {
    date: "AUG 15",
    year: "2026",
    city: "Dhaka",
    venue: "Bangabandhu National Stadium (Independence Day Special)",
    status: "invite",
    type: "special",
  },
]

export function Tour() {
  const { t } = useLanguage()

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "past": return t("tour.past")
      case "free": return t("tour.free_entry")
      case "invite": return t("tour.invite_only")
      case "upcoming": return t("tour.upcoming")
      default: return t("tour.upcoming")
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "past": return "bg-[#4A4840]"
      case "free": return "bg-[#22c55e]"
      case "invite": return "bg-[#7eb8ff]"
      case "upcoming": return "bg-[#C9A227] animate-pulse"
      default: return "bg-[#8A8274]"
    }
  }

  const getTypeLabel = (type: string) => {
    switch (type) {
      case "concert": return "Concert"
      case "acoustic": return "Acoustic Session"
      case "open-air": return "Open Air"
      case "festival": return "Festival"
      case "special": return "Special Event"
      default: return type
    }
  }

  const upcomingCount = SHOWS.filter(s => s.status !== "past").length

  return (
    <section id="tour" className="relative bg-[#09080A] section-pad overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute top-[-100px] left-[-100px] w-[500px] h-[500px] pointer-events-none">
        <div className="absolute inset-0 rounded-full" style={{
          background: "radial-gradient(circle, rgba(201,162,39,0.05) 0%, transparent 70%)"
        }} />
      </div>

      <div className="relative mx-auto max-w-[1400px] px-6 lg:px-10">
        <div className="flex items-end justify-between mb-12 flex-wrap gap-6">
          <div>
            <div className="flex items-center gap-4 mb-4">
              <span className="w-8 h-px bg-[#C9A227]" />
              <span className="eyebrow">{t("tour.eyebrow")}</span>
            </div>
            <h2 className="font-display text-[clamp(48px,7vw,96px)] leading-[0.95] tracking-[-0.03em] text-[#EDE8DC] text-shadow-hero">
              {t("tour.title").split(".")[0]}
              <span className="italic text-[#C9A227]">.</span>
            </h2>
          </div>
          <div className="flex items-center gap-3 text-[11px] tracking-[0.2em] uppercase text-[#8A8274]">
            <span className="w-2 h-2 rounded-full bg-[#C9A227] animate-pulse" />
            <span>{upcomingCount} {t("tour.shows_count")} · Bangladesh</span>
          </div>
        </div>

        <div className="border-t border-white/[0.06]">
          {SHOWS.map((show, i) => {
            const isPast = show.status === "past"
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: i * 0.04, duration: 0.5 }}
                className={`group grid grid-cols-[80px_1fr_auto] md:grid-cols-[120px_1fr_180px_auto] gap-3 md:gap-6 items-center py-6 md:py-7 px-2 md:px-4 -mx-2 md:-mx-4 border-b border-white/[0.06] transition-all duration-300 shine-hover ${
                  isPast ? "opacity-40" : "hover:bg-[rgba(201,162,39,0.03)]"
                }`}
              >
                {/* Date */}
                <div className="font-display text-[28px] md:text-[36px] leading-none text-[#EDE8DC] tracking-tight">
                  {show.date}
                  <div className="text-[10px] tracking-[0.3em] text-[#4A4840] uppercase mt-1">
                    {show.year}
                  </div>
                </div>

                {/* City + Venue */}
                <div>
                  <div className="font-display text-[22px] md:text-[28px] tracking-[-0.01em] text-[#EDE8DC] group-hover:text-[#C9A227] transition-colors leading-none flex items-center gap-2">
                    {show.city}
                    <span className="hidden md:inline text-[9px] tracking-[0.2em] uppercase text-[#4A4840] font-sans">
                      {getTypeLabel(show.type)}
                    </span>
                  </div>
                  <div className="text-[12px] text-[#8A8274] mt-1.5 flex items-center gap-1.5">
                    <MapPin size={11} />
                    {show.venue}
                  </div>
                </div>

                {/* Status */}
                <div className="hidden md:flex items-center gap-2">
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${getStatusColor(show.status)}`}
                  />
                  <span className="text-[11px] tracking-[0.2em] uppercase text-[#8A8274]">
                    {getStatusLabel(show.status)}
                  </span>
                </div>

                {/* CTA */}
                {!isPast ? (
                  <a
                    href="#"
                    data-cursor="link"
                    className="text-[11px] tracking-[0.2em] uppercase flex items-center gap-1.5 whitespace-nowrap text-[#C9A227] hover:text-[#E8BF45] transition-colors"
                  >
                    <Calendar size={12} />
                    <span className="hidden sm:inline">{t("tour.event_page")}</span>
                    <ArrowUpRight
                      size={13}
                      className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                    />
                  </a>
                ) : (
                  <span className="text-[11px] tracking-[0.2em] uppercase text-[#4A4840]">
                    {t("tour.past")}
                  </span>
                )}
              </motion.div>
            )
          })}
        </div>

        <div className="mt-10 flex justify-center">
          <a
            href="#"
            data-cursor="link"
            className="text-[11px] tracking-[0.25em] uppercase text-[#8A8274] hover:text-[#C9A227] transition-colors flex items-center gap-3 group"
          >
            <span className="w-12 h-px bg-current group-hover:w-16 transition-all" />
            {t("tour.archive")}
            <span className="w-12 h-px bg-current group-hover:w-16 transition-all" />
          </a>
        </div>
      </div>
    </section>
  )
}

"use client"

import { motion } from "framer-motion"
import { useRef, useState } from "react"
import { useLanguage } from "@/lib/i18n"
import { Play, ChevronLeft, ChevronRight } from "lucide-react"
import Image from "next/image"

const albums = [
  {
    id: 1,
    title: "Nocturnal",
    year: "2024",
    tracks: 6,
    type: "EP",
    image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 2,
    title: "Echoes of Dawn",
    titleBn: "ভোরের প্রতিধ্বনি",
    year: "2023",
    tracks: 12,
    type: "Album",
    image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 3,
    title: "Whispers",
    titleBn: "ফিসফিস",
    year: "2022",
    tracks: 8,
    type: "Album",
    image: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 4,
    title: "First Light",
    titleBn: "প্রথম আলো",
    year: "2021",
    tracks: 5,
    type: "EP",
    image: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 5,
    title: "Silence Speaks",
    titleBn: "নীরবতার ভাষা",
    year: "2020",
    tracks: 10,
    type: "Album",
    image: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?q=80&w=800&auto=format&fit=crop",
  },
]

export function DiscographySection() {
  const { t, language } = useLanguage()
  const scrollRef = useRef<HTMLDivElement>(null)
  const [hoveredId, setHoveredId] = useState<number | null>(null)

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = direction === "left" ? -400 : 400
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" })
    }
  }

  return (
    <section className="relative py-32 bg-[var(--surface)] overflow-hidden">
      <div className="mx-auto max-w-7xl px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="flex items-end justify-between mb-12"
        >
          <div>
            <span className="text-xs tracking-[0.3em] uppercase text-[var(--gold)]">
              Catalog
            </span>
            <h2 className={`mt-4 font-serif text-5xl md:text-6xl italic text-[var(--warm-white)] ${language === 'bn' ? 'font-[var(--font-bengali-serif)]' : ''}`}>
              {t("music.discography")}
            </h2>
          </div>

          {/* Navigation Arrows */}
          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={() => scroll("left")}
              className="w-12 h-12 rounded-full border border-[var(--warm-white)]/20 flex items-center justify-center text-[var(--warm-white)] hover:border-[var(--gold)] hover:text-[var(--gold)] transition-all duration-300"
              aria-label="Scroll left"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => scroll("right")}
              className="w-12 h-12 rounded-full border border-[var(--warm-white)]/20 flex items-center justify-center text-[var(--warm-white)] hover:border-[var(--gold)] hover:text-[var(--gold)] transition-all duration-300"
              aria-label="Scroll right"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </motion.div>
      </div>

      {/* Horizontal Scroll Container */}
      <div
        ref={scrollRef}
        className="horizontal-scroll flex gap-6 px-6 md:px-[calc((100vw-80rem)/2+1.5rem)] pb-8"
      >
        {albums.map((album, index) => (
          <motion.div
            key={album.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="flex-shrink-0 w-[300px] md:w-[350px] group cursor-pointer"
            onMouseEnter={() => setHoveredId(album.id)}
            onMouseLeave={() => setHoveredId(null)}
          >
            {/* Album Cover */}
            <div className="relative aspect-square overflow-hidden album-lift">
              <Image
                src={album.image}
                alt={album.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              
              {/* Hover Overlay */}
              <div className={`absolute inset-0 bg-[var(--charcoal)]/60 flex items-center justify-center transition-opacity duration-300 ${hoveredId === album.id ? 'opacity-100' : 'opacity-0'}`}>
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={hoveredId === album.id ? { scale: 1, opacity: 1 } : { scale: 0.8, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="w-16 h-16 rounded-full bg-[var(--gold)] flex items-center justify-center"
                >
                  <Play className="w-6 h-6 text-[var(--charcoal)] ml-1" />
                </motion.div>
              </div>

              {/* Year Badge */}
              <div className="absolute top-4 right-4 px-3 py-1 bg-[var(--charcoal)]/80 backdrop-blur-sm rounded-full">
                <span className="text-xs text-[var(--gold)] font-mono">{album.year}</span>
              </div>
            </div>

            {/* Album Info */}
            <div className="mt-5 space-y-2">
              <h3 className={`font-serif text-xl italic text-[var(--warm-white)] group-hover:text-[var(--gold)] transition-colors duration-300 ${language === 'bn' && album.titleBn ? 'font-[var(--font-bengali-serif)]' : ''}`}>
                {language === 'bn' && album.titleBn ? album.titleBn : album.title}
              </h3>
              <div className="flex items-center gap-3 text-sm text-[var(--warm-gray)]">
                <span>{album.type}</span>
                <span className="w-1 h-1 rounded-full bg-[var(--warm-gray)]" />
                <span>{album.tracks} {t("music.tracks")}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Gradient Fades */}
      <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[var(--surface)] to-transparent pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[var(--surface)] to-transparent pointer-events-none" />
    </section>
  )
}

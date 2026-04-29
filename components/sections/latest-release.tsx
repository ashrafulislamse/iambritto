"use client"

import { motion } from "framer-motion"
import { useLanguage } from "@/lib/i18n"
import { Play, Pause } from "lucide-react"
import { useState } from "react"
import Image from "next/image"

const streamingPlatforms = [
  { name: "Spotify", url: "#", icon: "🎵" },
  { name: "Apple Music", url: "#", icon: "🎧" },
  { name: "YouTube", url: "#", icon: "▶️" },
  { name: "Tidal", url: "#", icon: "🌊" },
]

export function LatestRelease() {
  const { t, language } = useLanguage()
  const [isPlaying, setIsPlaying] = useState(false)

  return (
    <section className="relative py-32 bg-[var(--charcoal)] overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[var(--surface)]/30 to-transparent" />
      
      <div className="relative mx-auto max-w-7xl px-6">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <span className="text-xs tracking-[0.3em] uppercase text-[var(--gold)]">
            New Music
          </span>
          <h2 className={`mt-4 font-serif text-5xl md:text-6xl italic text-[var(--warm-white)] ${language === 'bn' ? 'font-[var(--font-bengali-serif)]' : ''}`}>
            {t("music.latest")}
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Album Artwork */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative group"
          >
            {/* Vinyl Effect Background */}
            <div className="absolute inset-0 -right-12 flex items-center justify-end">
              <div className="w-[90%] aspect-square rounded-full bg-gradient-to-br from-zinc-900 via-zinc-800 to-zinc-900 opacity-80 group-hover:translate-x-8 transition-transform duration-700">
                <div className="absolute inset-[20%] rounded-full bg-[var(--gold)]/10" />
                <div className="absolute inset-[40%] rounded-full bg-[var(--charcoal)]" />
              </div>
            </div>

            {/* Album Cover */}
            <div className="relative aspect-square album-lift">
              <Image
                src="https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=1200&auto=format&fit=crop"
                alt="Latest Album"
                fill
                className="object-cover"
              />
              
              {/* Play Button Overlay */}
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="absolute inset-0 flex items-center justify-center bg-[var(--charcoal)]/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              >
                <div className="w-20 h-20 rounded-full bg-[var(--gold)] flex items-center justify-center transform scale-90 group-hover:scale-100 transition-transform duration-300">
                  {isPlaying ? (
                    <Pause className="w-8 h-8 text-[var(--charcoal)]" />
                  ) : (
                    <Play className="w-8 h-8 text-[var(--charcoal)] ml-1" />
                  )}
                </div>
              </button>
            </div>
          </motion.div>

          {/* Album Info */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-8"
          >
            <div>
              <p className="text-sm text-[var(--warm-gray)] tracking-wider uppercase mb-3">
                2024 · EP · 6 {t("music.tracks")}
              </p>
              <h3 className="font-serif text-4xl md:text-5xl italic text-[var(--warm-white)]">
                Nocturnal
              </h3>
              <p className={`mt-4 text-lg text-[var(--warm-gray)] leading-relaxed ${language === 'bn' ? 'font-[var(--font-bengali)]' : ''}`}>
                {language === 'bn' 
                  ? 'রাতের গভীরে যেখানে সুর খুঁজে পায় তার আসল রূপ। একটি সোনিক যাত্রা যা সীমানা ভেঙে দেয়।'
                  : 'A sonic journey through the depths of night, where sound finds its truest form. Six tracks that transcend boundaries.'
                }
              </p>
            </div>

            {/* Waveform Visualization (Decorative) */}
            <div className="flex items-center gap-0.5 h-16 py-4">
              {Array.from({ length: 60 }).map((_, i) => (
                <motion.div
                  key={i}
                  className="w-1 bg-[var(--gold)]/60 rounded-full"
                  initial={{ height: "20%" }}
                  animate={isPlaying ? {
                    height: ["20%", `${Math.random() * 80 + 20}%`, "20%"],
                  } : { height: "20%" }}
                  transition={{
                    duration: 0.5,
                    repeat: isPlaying ? Infinity : 0,
                    delay: i * 0.02,
                    ease: "easeInOut",
                  }}
                />
              ))}
            </div>

            {/* Streaming Platforms */}
            <div className="space-y-4">
              <p className={`text-sm text-[var(--warm-gray)] tracking-wider ${language === 'bn' ? 'font-[var(--font-bengali)]' : ''}`}>
                {t("music.listen_on")}
              </p>
              <div className="flex flex-wrap gap-3">
                {streamingPlatforms.map((platform) => (
                  <a
                    key={platform.name}
                    href={platform.url}
                    className="px-5 py-2.5 rounded-full border border-[var(--warm-white)]/10 text-[var(--warm-white)] text-sm hover:border-[var(--gold)] hover:text-[var(--gold)] transition-all duration-300"
                  >
                    {platform.name}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

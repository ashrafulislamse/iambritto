"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Play, X } from "lucide-react"
import Image from "next/image"
import { useLanguage } from "@/lib/i18n"

// ──────────────────────────────────────
// Add your real YouTube video IDs here
// Find it: youtube.com/watch?v=VIDEO_ID
// ──────────────────────────────────────
const VIDEOS = [
  {
    id: 1,
    ytId: "dQw4w9WgXcQ",       // ← Replace with real YouTube video ID
    title: "Echoes — Live at Shilpakala Academy",
    duration: "5:42",
    type: "Live",
    cover: "/video-live.png",    // Custom thumbnail (or leave empty to use YouTube's)
    big: true,
  },
  {
    id: 2,
    ytId: "dQw4w9WgXcQ",       // ← Replace with real YouTube video ID
    title: "If Stars Could Talk — Music Video",
    duration: "4:18",
    type: "Official",
    cover: "/story-concert.png",
  },
  {
    id: 3,
    ytId: "dQw4w9WgXcQ",       // ← Replace with real YouTube video ID
    title: "Bedroom Studio — Acoustic Session",
    duration: "3:21",
    type: "Acoustic",
    cover: "/story-bedroom.png",
  },
  {
    id: 4,
    ytId: "dQw4w9WgXcQ",       // ← Replace with real YouTube video ID
    title: "Behind the Scenes — Recording Day",
    duration: "8:04",
    type: "BTS",
    cover: "/story-studio.png",
  },
]

// Get thumbnail: custom image > YouTube maxres > YouTube default
function getThumb(video: (typeof VIDEOS)[0]) {
  if (video.cover) return video.cover
  return `https://img.youtube.com/vi/${video.ytId}/maxresdefault.jpg`
}

export function Videos() {
  const [playing, setPlaying] = useState<string | null>(null)
  const [lightbox, setLightbox] = useState<string | null>(null)
  const { t } = useLanguage()
  const big = VIDEOS[0]
  const rest = VIDEOS.slice(1)

  // Inline play — replaces thumbnail with YouTube embed
  const playInline = (ytId: string) => setPlaying(ytId)

  // Lightbox play — fullscreen overlay
  const playLightbox = (ytId: string) => setLightbox(ytId)

  return (
    <section id="videos" className="relative bg-[#09080A] section-pad">
      {/* Ambient glow */}
      <div className="absolute top-1/2 right-[-200px] -translate-y-1/2 w-[500px] h-[500px] pointer-events-none">
        <div className="absolute inset-0 rounded-full" style={{
          background: "radial-gradient(circle, rgba(201,162,39,0.05) 0%, transparent 70%)"
        }} />
      </div>

      <div className="relative mx-auto max-w-[1400px] px-6 lg:px-10">
        <div className="flex items-end justify-between mb-12 flex-wrap gap-6">
          <div>
            <div className="flex items-center gap-4 mb-4">
              <span className="w-8 h-px bg-[#C9A227]" />
              <span className="eyebrow">{t("videos.eyebrow")}</span>
            </div>
            <h2 className="font-display text-[clamp(48px,7vw,96px)] leading-[0.95] tracking-[-0.03em] text-[#EDE8DC] text-shadow-hero">
              {t("videos.title_in")} <span className="italic text-[#C9A227]">{t("videos.title")}</span>
            </h2>
          </div>
          <a
            href="https://youtube.com/@iambritto"
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="link"
            className="text-[12px] tracking-[0.2em] uppercase text-[#8A8274] hover:text-[#C9A227] flex items-center gap-2 group transition-colors"
          >
            <span>{t("videos.yt_channel")}</span>
            <span className="w-8 h-px bg-current group-hover:w-12 transition-all" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6">
          {/* ── Featured (big) card ── */}
          <div className="group relative md:col-span-8 aspect-[16/10] overflow-hidden bg-[#111019] shine-hover">
            {playing === big.ytId ? (
              // YouTube embed — replaces thumbnail
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${big.ytId}?autoplay=1&rel=0&modestbranding=1&color=white`}
                title={big.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="absolute inset-0 w-full h-full z-10"
              />
            ) : (
              // Custom thumbnail with play button
              <button
                onClick={() => playInline(big.ytId)}
                className="absolute inset-0 w-full h-full text-left cursor-pointer"
                aria-label={`Play ${big.title}`}
              >
                <Image
                  src={getThumb(big)}
                  alt={big.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 65vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#09080A]/90 via-[#09080A]/20 to-transparent" />

                {/* Play button */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-20 h-20 rounded-full border border-[#C9A227]/40 backdrop-blur-sm bg-[#09080A]/30 flex items-center justify-center group-hover:scale-110 group-hover:bg-[#C9A227] group-hover:border-[#C9A227] transition-all duration-300">
                    <Play
                      size={20}
                      className="text-[#C9A227] group-hover:text-[#09080A] ml-1 transition-colors"
                      fill="currentColor"
                    />
                  </div>
                </div>

                {/* Info overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="px-2.5 py-1 text-[9px] tracking-[0.25em] uppercase bg-[#C9A227] text-[#09080A] font-medium">
                      {t("videos.featured")}
                    </span>
                    <span className="text-[10px] tracking-[0.25em] uppercase text-[#8A8274]">
                      {big.type} · {big.duration}
                    </span>
                  </div>
                  <h3 className="font-display text-[clamp(24px,3.5vw,48px)] tracking-[-0.01em] leading-[1.05] text-[#EDE8DC] max-w-[600px] text-shadow-hero">
                    {big.title}
                  </h3>
                </div>

                {/* Gold corner accents */}
                <div className="absolute top-0 left-0 w-10 h-10 border-t border-l border-[#C9A227]/20 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="absolute bottom-0 right-0 w-10 h-10 border-b border-r border-[#C9A227]/20 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
            )}
          </div>

          {/* ── Smaller cards ── */}
          <div className="md:col-span-4 grid grid-cols-1 gap-4 md:gap-6">
            {rest.map((v) => (
              <button
                key={v.id}
                onClick={() => playLightbox(v.ytId)}
                data-cursor="drag"
                className="group relative aspect-[16/10] overflow-hidden text-left bg-[#111019] shine-hover"
              >
                <Image
                  src={getThumb(v)}
                  alt={v.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#09080A]/90 via-transparent" />

                <div className="absolute top-4 right-4">
                  <div className="w-10 h-10 rounded-full border border-[#C9A227]/40 backdrop-blur-sm bg-[#09080A]/40 flex items-center justify-center group-hover:bg-[#C9A227] transition-colors">
                    <Play
                      size={11}
                      className="text-[#C9A227] group-hover:text-[#09080A] ml-0.5"
                      fill="currentColor"
                    />
                  </div>
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <p className="text-[9px] tracking-[0.25em] uppercase text-[#8A8274] mb-1">
                    {v.type} · {v.duration}
                  </p>
                  <h4 className="font-display text-[18px] md:text-[20px] tracking-[-0.005em] leading-tight text-[#EDE8DC]">
                    {v.title}
                  </h4>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ── Lightbox player ── */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[200] bg-[#09080A]/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
            onClick={() => setLightbox(null)}
          >
            <button
              onClick={() => setLightbox(null)}
              className="absolute top-4 right-4 sm:top-6 sm:right-6 w-12 h-12 rounded-full border border-white/10 text-[#EDE8DC] hover:border-[#C9A227] hover:text-[#C9A227] flex items-center justify-center transition-colors z-10"
              aria-label="Close"
            >
              <X size={18} />
            </button>
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-[1100px] aspect-video bg-black rounded-lg overflow-hidden shadow-[0_40px_80px_-20px_rgba(0,0,0,0.8)]"
              onClick={(e) => e.stopPropagation()}
            >
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${lightbox}?autoplay=1&rel=0&modestbranding=1&color=white`}
                title="Video player"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="absolute inset-0 w-full h-full"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

"use client"

import { useState, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Play, Pause, ArrowLeft, ArrowRight } from "lucide-react"
import Image from "next/image"
import { useLanguage } from "@/lib/i18n"

type Track = {
  n: string
  title: string
  duration: string
}

type Album = {
  id: string
  title: string
  year: string
  type: string
  cover: string
  tracks: Track[]
}

const ALBUMS: Album[] = [
  {
    id: "echoes",
    title: "Echoes & Embers",
    year: "2026",
    type: "LP · 11 tracks",
    cover: "/album-cover.png",
    tracks: [
      { n: "01", title: "Threshold", duration: "3:42" },
      { n: "02", title: "The Voice You Didn't Know", duration: "4:18" },
      { n: "03", title: "Embers (Interlude)", duration: "1:55" },
      { n: "04", title: "Heavy", duration: "3:51" },
      { n: "05", title: "Twenty-Three", duration: "4:02" },
      { n: "06", title: "Smoke Signals", duration: "3:36" },
      { n: "07", title: "If Stars Could Talk", duration: "4:44" },
      { n: "08", title: "Bedroom Studio", duration: "3:21" },
      { n: "09", title: "Forgive the Hour", duration: "5:12" },
      { n: "10", title: "Echoes", duration: "4:08" },
      { n: "11", title: "And Everything To Say", duration: "6:24" },
    ],
  },
  {
    id: "midnight",
    title: "Midnight Sessions",
    year: "2024",
    type: "EP · 5 tracks",
    cover: "/album-midnight.png",
    tracks: [
      { n: "01", title: "Quiet Things", duration: "3:14" },
      { n: "02", title: "Slow Burn", duration: "3:48" },
      { n: "03", title: "Last Light", duration: "4:02" },
      { n: "04", title: "Nothing Said", duration: "3:33" },
      { n: "05", title: "After Hours", duration: "4:21" },
    ],
  },
  {
    id: "first-light",
    title: "First Light",
    year: "2022",
    type: "LP · 9 tracks",
    cover: "/album-firstlight.png",
    tracks: [
      { n: "01", title: "Open", duration: "2:48" },
      { n: "02", title: "Honest Lies", duration: "3:55" },
      { n: "03", title: "Threadbare", duration: "4:12" },
      { n: "04", title: "Backseat", duration: "3:28" },
      { n: "05", title: "Holding On", duration: "4:00" },
      { n: "06", title: "Stay (Demo)", duration: "3:18" },
      { n: "07", title: "Lighthouse", duration: "4:33" },
      { n: "08", title: "Nineteen", duration: "3:52" },
      { n: "09", title: "Close", duration: "5:04" },
    ],
  },
  {
    id: "demos",
    title: "Bedroom Demos",
    year: "2020",
    type: "Demo · 7 tracks",
    cover: "/story-bedroom.png",
    tracks: [
      { n: "01", title: "First Try", duration: "2:14" },
      { n: "02", title: "Voice Memo #4", duration: "1:48" },
      { n: "03", title: "Maybe Tomorrow", duration: "3:02" },
      { n: "04", title: "Unfinished", duration: "2:33" },
      { n: "05", title: "Late Night", duration: "3:44" },
      { n: "06", title: "Just Chords", duration: "2:08" },
      { n: "07", title: "Sleep", duration: "3:18" },
    ],
  },
  {
    id: "singles",
    title: "Singles & Sketches",
    year: "Ongoing",
    type: "Singles · 12 tracks",
    cover: "/story-concert.png",
    tracks: [
      { n: "01", title: "If You Hear This", duration: "3:42" },
      { n: "02", title: "Late Night Drive", duration: "4:08" },
      { n: "03", title: "Nothing Happens", duration: "3:55" },
      { n: "04", title: "Two AM", duration: "4:22" },
    ],
  },
]

export function MusicShelf({
  onPlay,
}: {
  onPlay: (track: { album: string; title: string; cover: string }) => void
}) {
  const [activeId, setActiveId] = useState<string>(ALBUMS[0].id)
  const [playingTrack, setPlayingTrack] = useState<string | null>(null)
  const railRef = useRef<HTMLDivElement>(null)
  const { t } = useLanguage()

  const active = ALBUMS.find((a) => a.id === activeId)!

  const scroll = (dir: "left" | "right") => {
    if (!railRef.current) return
    const amount = railRef.current.clientWidth * 0.7
    railRef.current.scrollBy({
      left: dir === "left" ? -amount : amount,
      behavior: "smooth",
    })
  }

  return (
    <section id="music" className="relative bg-[#09080A] section-pad overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute top-[-100px] right-[-100px] w-[500px] h-[500px] pointer-events-none">
        <div className="absolute inset-0 rounded-full" style={{
          background: "radial-gradient(circle, rgba(201,162,39,0.05) 0%, transparent 70%)"
        }} />
      </div>

      <div className="relative mx-auto max-w-[1400px] px-6 lg:px-10">
        {/* Header */}
        <div className="flex items-end justify-between mb-12 md:mb-16 flex-wrap gap-6">
          <div>
            <div className="flex items-center gap-4 mb-4">
              <span className="w-8 h-px bg-[#C9A227]" />
              <span className="eyebrow">{t("music.eyebrow")}</span>
            </div>
            <h2 className="font-display text-[clamp(48px,7vw,96px)] leading-[0.95] tracking-[-0.03em] text-[#EDE8DC] text-shadow-hero">
              {t("music.title_the")} <span className="italic text-[#C9A227]">{t("music.title_records")}</span>
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => scroll("left")}
              data-cursor="link"
              className="w-12 h-12 border border-[rgba(255,255,255,0.08)] text-[#8A8274] hover:text-[#EDE8DC] hover:border-[#C9A227] transition-colors flex items-center justify-center rounded-full"
              aria-label="Scroll left"
            >
              <ArrowLeft size={16} />
            </button>
            <button
              onClick={() => scroll("right")}
              data-cursor="link"
              className="w-12 h-12 border border-[rgba(255,255,255,0.08)] text-[#8A8274] hover:text-[#EDE8DC] hover:border-[#C9A227] transition-colors flex items-center justify-center rounded-full"
              aria-label="Scroll right"
            >
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* Horizontal Rail */}
      <div
        ref={railRef}
        className="no-scrollbar scroll-snap-x flex gap-6 overflow-x-auto pl-6 lg:pl-10 pr-6 lg:pr-10 pb-2"
      >
        {ALBUMS.map((album) => (
          <button
            key={album.id}
            onClick={() => setActiveId(album.id)}
            data-cursor="drag"
            className={`group relative flex-shrink-0 w-[280px] sm:w-[320px] md:w-[360px] text-left transition-all duration-300`}
          >
            <div
              className={`relative aspect-square overflow-hidden mb-4 transition-all duration-500 ${
                activeId === album.id
                  ? "ring-1 ring-[#C9A227] -translate-y-2 shadow-[0_30px_60px_-20px_rgba(201,162,39,0.3)]"
                  : "ring-1 ring-transparent group-hover:-translate-y-2"
              }`}
            >
              <Image
                src={album.cover}
                alt={album.title}
                fill
                sizes="360px"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#09080A]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

              {/* Circular LISTEN label - rotating */}
              <div className="absolute top-4 right-4 w-16 h-16 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <svg
                  viewBox="0 0 100 100"
                  className="w-full h-full"
                  style={{ animation: "spin-slow 8s linear infinite" }}
                >
                  <defs>
                    <path
                      id={`circle-${album.id}`}
                      d="M 50, 50 m -36, 0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
                    />
                  </defs>
                  <text
                    fill="#C9A227"
                    fontSize="11"
                    letterSpacing="3"
                    fontFamily="var(--font-sans)"
                    fontWeight="500"
                  >
                    <textPath href={`#circle-${album.id}`}>
                      LISTEN · LISTEN · LISTEN ·
                    </textPath>
                  </text>
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <Play size={14} className="text-[#C9A227]" fill="currentColor" />
                </div>
              </div>

              {/* Year badge */}
              <div className="absolute bottom-4 left-4 text-[10px] tracking-[0.3em] uppercase text-[#EDE8DC] opacity-80">
                {album.year}
              </div>
            </div>

            <div className="space-y-1">
              <h3 className="font-display text-[24px] md:text-[28px] tracking-[-0.01em] text-[#EDE8DC] leading-tight">
                {album.title}
              </h3>
              <p className="text-[11px] tracking-[0.18em] uppercase text-[#8A8274]">
                {album.type}
              </p>
            </div>
          </button>
        ))}
      </div>

      {/* Tracklist Panel */}
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10 mt-16">
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 lg:grid-cols-[380px_1fr] gap-12 items-start"
          >
            {/* Album info */}
            <div className="lg:sticky lg:top-24">
              <div className="relative aspect-square mb-6 overflow-hidden">
                <Image
                  src={active.cover}
                  alt={active.title}
                  fill
                  sizes="380px"
                  className="object-cover"
                />
              </div>
              <p className="eyebrow mb-2 text-[#8A8274]">{t("music.album")}</p>
              <h3 className="font-display text-[clamp(28px,3vw,40px)] tracking-[-0.01em] text-[#EDE8DC] mb-2">
                {active.title}
              </h3>
              <p className="text-[12px] tracking-[0.18em] uppercase text-[#8A8274] mb-6">
                {active.year} · {active.type}
              </p>
              <div className="flex gap-2">
                <button
                  onClick={() => {
                    const first = active.tracks[0]
                    setPlayingTrack(`${active.id}-${first.n}`)
                    onPlay({
                      album: active.title,
                      title: first.title,
                      cover: active.cover,
                    })
                  }}
                  data-cursor="button"
                  className="btn-gold"
                >
                  <Play size={12} fill="currentColor" />
                  {t("music.play")}
                </button>
                <button data-cursor="button" className="btn-ghost">
                  {t("music.save")}
                </button>
              </div>
            </div>

            {/* Tracks */}
            <div>
              <div className="flex items-center justify-between border-b border-[rgba(255,255,255,0.06)] pb-3 mb-2">
                <span className="text-[10px] tracking-[0.3em] uppercase text-[#8A8274]">
                  {t("music.tracklist")}
                </span>
                <span className="text-[10px] tracking-[0.3em] uppercase text-[#8A8274]">
                  {t("music.length_label")}
                </span>
              </div>
              <ul className="divide-y divide-[rgba(255,255,255,0.04)]">
                {active.tracks.map((track) => {
                  const id = `${active.id}-${track.n}`
                  const isPlaying = playingTrack === id
                  return (
                    <li
                      key={id}
                      onClick={() => {
                        setPlayingTrack(isPlaying ? null : id)
                        if (!isPlaying) {
                          onPlay({
                            album: active.title,
                            title: track.title,
                            cover: active.cover,
                          })
                        }
                      }}
                      data-cursor="link"
                      className={`group grid grid-cols-[40px_36px_1fr_auto] gap-4 items-center py-4 px-2 transition-colors ${
                        isPlaying
                          ? "bg-[rgba(201,162,39,0.04)] border-l-2 border-[#C9A227] -ml-2 pl-4"
                          : "hover:bg-[rgba(255,255,255,0.02)] border-l-2 border-transparent -ml-2 pl-4"
                      }`}
                    >
                      <span className="text-[11px] tracking-[0.2em] text-[#4A4840] tabular-nums">
                        {track.n}
                      </span>
                      <div className="w-8 h-8 flex items-center justify-center">
                        {isPlaying ? (
                          <Pause
                            size={14}
                            className="text-[#C9A227]"
                            fill="currentColor"
                          />
                        ) : (
                          <Play
                            size={14}
                            className="text-[#8A8274] opacity-0 group-hover:opacity-100 transition-opacity"
                            fill="currentColor"
                          />
                        )}
                      </div>
                      <span
                        className={`font-display text-[20px] md:text-[24px] tracking-[-0.01em] transition-colors ${
                          isPlaying
                            ? "text-[#C9A227] italic"
                            : "text-[#EDE8DC] group-hover:text-[#C9A227]"
                        }`}
                      >
                        {track.title}
                      </span>
                      <span className="text-[12px] tabular-nums text-[#8A8274]">
                        {track.duration}
                      </span>
                    </li>
                  )
                })}
              </ul>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}

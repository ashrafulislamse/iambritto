"use client"

import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Play, Pause, SkipBack, SkipForward, Volume2, X } from "lucide-react"
import Image from "next/image"

export type NowPlaying = {
  album: string
  title: string
  cover: string
} | null

export function MiniPlayer({
  track,
  onClose,
}: {
  track: NowPlaying
  onClose: () => void
}) {
  const [playing, setPlaying] = useState(true)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    if (!track) return
    setProgress(0)
    setPlaying(true)
  }, [track])

  useEffect(() => {
    if (!playing || !track) return
    const interval = setInterval(() => {
      setProgress((p) => (p >= 100 ? 100 : p + 0.3))
    }, 100)
    return () => clearInterval(interval)
  }, [playing, track])

  return (
    <AnimatePresence>
      {track && (
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ type: "spring", stiffness: 260, damping: 28 }}
          className="fixed bottom-4 left-4 right-4 md:left-1/2 md:-translate-x-1/2 md:right-auto md:w-[640px] z-40"
        >
          <div className="glass rounded-md overflow-hidden shadow-[0_30px_60px_-20px_rgba(0,0,0,0.6)]">
            {/* Progress line */}
            <div className="h-px bg-[rgba(255,255,255,0.06)] relative">
              <div
                className="absolute top-0 left-0 h-full bg-[#C9A227] transition-all"
                style={{ width: `${progress}%` }}
              />
            </div>

            <div className="flex items-center gap-3 md:gap-4 px-3 md:px-4 py-3">
              <div className="relative w-12 h-12 flex-shrink-0 overflow-hidden">
                <Image
                  src={track.cover}
                  alt={track.album}
                  fill
                  sizes="48px"
                  className="object-cover"
                />
              </div>

              <div className="min-w-0 flex-1">
                <div className="font-display text-[16px] md:text-[18px] text-[#EDE8DC] truncate leading-tight">
                  {track.title}
                </div>
                <div className="text-[10px] tracking-[0.2em] uppercase text-[#8A8274] truncate">
                  {track.album} · Britto
                </div>
              </div>

              <div className="flex items-center gap-1 md:gap-2">
                <button
                  data-cursor="link"
                  className="hidden sm:flex w-9 h-9 items-center justify-center text-[#8A8274] hover:text-[#EDE8DC]"
                  aria-label="Previous"
                >
                  <SkipBack size={14} />
                </button>
                <button
                  onClick={() => setPlaying((p) => !p)}
                  data-cursor="link"
                  className="w-10 h-10 rounded-full bg-[#C9A227] hover:bg-[#E8BF45] text-[#09080A] flex items-center justify-center transition-colors"
                  aria-label={playing ? "Pause" : "Play"}
                >
                  {playing ? (
                    <Pause size={14} fill="currentColor" />
                  ) : (
                    <Play size={14} fill="currentColor" className="ml-0.5" />
                  )}
                </button>
                <button
                  data-cursor="link"
                  className="hidden sm:flex w-9 h-9 items-center justify-center text-[#8A8274] hover:text-[#EDE8DC]"
                  aria-label="Next"
                >
                  <SkipForward size={14} />
                </button>
                <div className="w-px h-6 bg-[rgba(255,255,255,0.08)] hidden md:block mx-1" />
                <button
                  data-cursor="link"
                  className="hidden md:flex w-9 h-9 items-center justify-center text-[#8A8274] hover:text-[#EDE8DC]"
                  aria-label="Volume"
                >
                  <Volume2 size={14} />
                </button>
                <button
                  onClick={onClose}
                  data-cursor="link"
                  className="w-9 h-9 flex items-center justify-center text-[#4A4840] hover:text-[#EDE8DC]"
                  aria-label="Close player"
                >
                  <X size={14} />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

"use client"

import { useState, useEffect, useRef } from "react"
import { motion } from "framer-motion"
import { Play, Pause, ArrowRight } from "lucide-react"
import Image from "next/image"
import { useLanguage } from "@/lib/i18n"

export function Hero({ revealed }: { revealed: boolean }) {
  const [playing, setPlaying] = useState(false)
  const ref = useRef<HTMLElement>(null)
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const { t, language } = useLanguage()
  const NAME = language === "bn" ? "বৃত্ত" : "BRITTO"

  const togglePlay = () => {
    if (!audioRef.current) {
      audioRef.current = new Audio("/ambient.mp3")
      audioRef.current.loop = true
    }
    if (playing) {
      audioRef.current.pause()
    } else {
      audioRef.current.play().catch(() => {})
    }
    setPlaying(!playing)
  }

  // Parallax
  useEffect(() => {
    const hero = ref.current
    if (!hero) return
    const onMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 10
      const y = (e.clientY / window.innerHeight - 0.5) * 6
      hero.style.setProperty("--px", `${x}px`)
      hero.style.setProperty("--py", `${y}px`)
    }
    window.addEventListener("mousemove", onMove, { passive: true })
    return () => window.removeEventListener("mousemove", onMove)
  }, [])

  return (
    <section
      ref={ref}
      id="hero"
      className="relative min-h-[100dvh] w-full overflow-hidden"
      style={{ "--px": "0px", "--py": "0px" } as React.CSSProperties}
    >
      {/* ── Background image with parallax ── */}
      <div className="absolute inset-[-20px] z-0" style={{
        transform: "translate(var(--px), var(--py))",
        transition: "transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)",
      }}>
        <Image
          src="/hero-bg.png"
          alt=""
          fill
          priority
          className="object-cover object-[center_20%]"
          sizes="100vw"
        />
      </div>

      {/* ── Heavy gradient overlays for text readability ── */}
      <div className="absolute inset-0 z-[1]" style={{
        background: "linear-gradient(180deg, rgba(9,8,10,0.4) 0%, rgba(9,8,10,0.2) 30%, rgba(9,8,10,0.6) 65%, #09080A 100%)"
      }} />
      <div className="absolute inset-0 z-[1]" style={{
        background: "linear-gradient(90deg, rgba(9,8,10,0.95) 0%, rgba(9,8,10,0.7) 25%, rgba(9,8,10,0.2) 50%, transparent 70%)"
      }} />

      {/* ── Decorative gold grid lines ── */}
      <div className="absolute inset-0 z-[2] pointer-events-none opacity-[0.03]">
        <div className="absolute top-0 left-[20%] w-px h-full bg-[#C9A227]" />
        <div className="absolute top-0 left-[40%] w-px h-full bg-[#C9A227]" />
        <div className="absolute top-0 left-[60%] w-px h-full bg-[#C9A227]" />
        <div className="absolute top-0 left-[80%] w-px h-full bg-[#C9A227]" />
      </div>

      {/* ── Ambient gold glow ── */}
      <div className="absolute top-[-20%] right-[-5%] w-[800px] h-[800px] z-[2] pointer-events-none">
        <div className="absolute inset-0 rounded-full" style={{
          background: "radial-gradient(circle, rgba(201,162,39,0.12) 0%, transparent 60%)"
        }} />
      </div>

      {/* ── Floating particles ── */}
      <div className="absolute inset-0 z-[3] pointer-events-none overflow-hidden">
        {[0.4, 0.55, 0.35, 0.5, 0.45, 0.6].map((op, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-[#C9A227]"
            style={{
              left: `${15 + i * 14}%`,
              bottom: "-5%",
              opacity: op,
              animation: `float-particle ${8 + i * 2}s ease-in-out infinite`,
              animationDelay: `${i * 1.2}s`,
            }}
          />
        ))}
      </div>

      {/* ── Main content ── */}
      <div className="relative z-10 min-h-[100dvh] flex flex-col justify-end pb-[10vh] md:pb-[14vh]">
        <div className="mx-auto max-w-[1400px] w-full px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">

            {/* Left: text content */}
            <div className="lg:col-span-7 xl:col-span-6">
              {/* Eyebrow */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={revealed ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.3, duration: 0.7 }}
                className="flex items-center gap-4 mb-5"
              >
                <span className="w-12 h-px bg-gradient-to-r from-[#C9A227] to-transparent" />
                <span className="eyebrow">{t("hero.eyebrow")}</span>
              </motion.div>

              {/* Name */}
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={revealed ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.15, duration: 1, ease: [0.16, 1, 0.3, 1] }}
                className="font-display text-[clamp(80px,15vw,180px)] leading-[0.85] tracking-[-0.05em] text-[#EDE8DC] mb-4 text-shadow-hero"
              >
                {NAME}
                <motion.span
                  className="inline-block text-[#C9A227]"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={revealed ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 1.0, duration: 0.5, type: "spring", stiffness: 300 }}
                >
                  .
                </motion.span>
              </motion.h1>

              {/* Tagline */}
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={revealed ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.8, duration: 0.7 }}
                className="font-display italic text-[clamp(18px,2.2vw,30px)] text-[#8A8274] mb-8 max-w-[480px] leading-[1.45]"
              >
                {t("hero.tagline")}
              </motion.p>

              {/* CTAs */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={revealed ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 1.0, duration: 0.6 }}
                className="flex flex-wrap items-center gap-3"
              >
                <button
                  onClick={togglePlay}
                  data-cursor="button"
                  className="btn-gold group gold-glow"
                >
                  {playing ? (
                    <Pause size={14} fill="currentColor" className="-ml-0.5" />
                  ) : (
                    <Play size={14} fill="currentColor" className="-ml-0.5" />
                  )}
                  <span>{playing ? t("hero.playing") : t("hero.listen")}</span>
                  {playing && (
                    <span className="flex items-end gap-[2px] ml-1 h-3">
                      {[1, 2, 3].map((n) => (
                        <span
                          key={n}
                          className="w-[2px] bg-[#09080A] rounded-full"
                          style={{
                            animation: `equalizer 0.${4 + n}s ease-in-out infinite alternate`,
                            height: `${4 + n * 3}px`,
                          }}
                        />
                      ))}
                    </span>
                  )}
                </button>

                <a href="#videos" data-cursor="button" className="btn-ghost group">
                  <span>{t("hero.watch")}</span>
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </a>
              </motion.div>
            </div>

            {/* Right: glass stats card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={revealed ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 1.3, duration: 0.7 }}
              className="hidden lg:block lg:col-span-5 xl:col-span-6"
            >
              <div className="ml-auto max-w-[320px]">
                <div className="glass-premium rounded-xl p-5 border border-white/[0.04]">
                  {/* Now playing indicator */}
                  <div className="flex items-center gap-3 mb-4 pb-4 border-b border-white/[0.06]">
                    <div className="relative w-10 h-10 rounded-lg overflow-hidden flex-shrink-0">
                      <Image src="/album-cover.png" alt="Album" fill sizes="40px" className="object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[11px] tracking-[0.2em] uppercase text-[#C9A227] mb-0.5">
                        {t("hero.nowplaying_label")}
                      </p>
                      <p className="text-[14px] text-[#EDE8DC] truncate font-display">
                        Echoes &amp; Embers
                      </p>
                    </div>
                    {/* Animated bars */}
                    <div className="flex items-end gap-[3px] h-4">
                      {[1, 2, 3, 4].map((n) => (
                        <span
                          key={n}
                          className="w-[2.5px] rounded-full bg-[#C9A227]"
                          style={{
                            animation: `equalizer 0.${3 + n}s ease-in-out infinite alternate`,
                            height: `${3 + n * 3}px`,
                          }}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Stats row */}
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { label: "YouTube", value: "18K+" },
                      { label: "Facebook", value: "25K+" },
                      { label: "Shows", value: "50+" },
                    ].map((s) => (
                      <div key={s.label} className="text-center">
                        <p className="font-display text-[22px] text-[#EDE8DC] leading-none mb-1">{s.value}</p>
                        <p className="text-[9px] tracking-[0.2em] uppercase text-[#4A4840]">{s.label}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Gold accent line below card */}
                <div className="mt-3 ml-auto w-16 h-px bg-gradient-to-r from-transparent to-[#C9A227]/30" />
              </div>
            </motion.div>

          </div>
        </div>
      </div>

      {/* ── Scroll indicator ── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={revealed ? { opacity: 1 } : {}}
        transition={{ delay: 1.6, duration: 0.6 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 z-10"
      >
        <span className="text-[9px] tracking-[0.32em] uppercase text-[#8A8274]">
          {t("hero.scroll")}
        </span>
        <div className="w-px h-12 bg-[#1A1825] relative overflow-hidden">
          <div className="absolute inset-0 w-px bg-[#C9A227] scroll-line" />
        </div>
      </motion.div>

      {/* ── Side metadata - left ── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={revealed ? { opacity: 1 } : {}}
        transition={{ delay: 1.4, duration: 0.6 }}
        className="hidden lg:flex absolute left-6 top-1/2 -translate-y-1/2 -rotate-90 origin-left z-10 items-center gap-3 whitespace-nowrap"
      >
        <span className="text-[10px] tracking-[0.4em] uppercase text-[#4A4840]">
          {t("hero.nowplaying_label")}
        </span>
        <span className="w-6 h-px bg-[#4A4840]" />
        <span className="text-[10px] tracking-[0.3em] uppercase text-[#C9A227] font-medium">
          Echoes &amp; Embers
        </span>
      </motion.div>

      {/* ── Side metadata - right ── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={revealed ? { opacity: 1 } : {}}
        transition={{ delay: 1.5, duration: 0.6 }}
        className="hidden lg:flex absolute right-6 top-1/2 -translate-y-1/2 rotate-90 origin-right z-10 items-center gap-3 whitespace-nowrap"
      >
        <span className="text-[10px] tracking-[0.3em] uppercase text-[#4A4840]">
          MMXXVI
        </span>
        <span className="w-6 h-px bg-[#4A4840]" />
        <span className="text-[10px] tracking-[0.3em] uppercase text-[#4A4840]">
          Bangladesh
        </span>
      </motion.div>

      {/* ── Bottom decorative gold border ── */}
      <div className="absolute bottom-0 left-0 right-0 h-px z-10 bg-gradient-to-r from-transparent via-[#C9A227]/20 to-transparent" />
    </section>
  )
}

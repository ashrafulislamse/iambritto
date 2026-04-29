"use client"

import { useEffect, useState, useRef } from "react"
import { motion } from "framer-motion"
import { useLanguage } from "@/lib/i18n"
import { Volume2, VolumeX, ChevronDown, Play } from "lucide-react"
import Link from "next/link"

export function HeroSection() {
  const { t, language } = useLanguage()
  const [isMuted, setIsMuted] = useState(true)
  const [isLoaded, setIsLoaded] = useState(false)
  const audioRef = useRef<HTMLAudioElement>(null)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  const toggleMute = () => {
    if (audioRef.current) {
      audioRef.current.muted = !isMuted
      if (isMuted) {
        audioRef.current.play()
      }
    }
    setIsMuted(!isMuted)
  }

  // Letter animation for "BRITTO"
  const name = "BRITTO"
  const letterVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: (i: number) => ({
      y: 0,
      opacity: 1,
      transition: {
        delay: 0.5 + i * 0.08,
        duration: 0.8,
        ease: [0.215, 0.61, 0.355, 1],
      },
    }),
  }

  return (
    <section className="relative h-screen w-full overflow-hidden bg-[var(--charcoal)]">
      {/* Background Image with Parallax */}
      <div className="absolute inset-0">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-110"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?q=80&w=2940&auto=format&fit=crop')`,
          }}
        />
        {/* Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--charcoal)] via-[var(--charcoal)]/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-[var(--charcoal)]/80 via-transparent to-[var(--charcoal)]/40" />
        <div className="absolute inset-0 bg-[var(--charcoal)]/30" />
      </div>

      {/* Ambient Audio */}
      <audio ref={audioRef} loop muted>
        <source src="/ambient.mp3" type="audio/mpeg" />
      </audio>

      {/* Content */}
      <div className="relative h-full flex flex-col items-center justify-center px-6">
        {/* Name with Staggered Animation */}
        <div className="overflow-hidden">
          <motion.h1 
            className="font-serif text-[15vw] md:text-[12vw] lg:text-[10vw] font-semibold italic leading-none tracking-tight text-[var(--warm-white)] text-glow"
            initial="hidden"
            animate={isLoaded ? "visible" : "hidden"}
          >
            {name.split("").map((letter, i) => (
              <motion.span
                key={i}
                custom={i}
                variants={letterVariants}
                className="inline-block"
              >
                {letter}
              </motion.span>
            ))}
          </motion.h1>
        </div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className={`mt-6 font-serif text-xl md:text-2xl italic text-[var(--gold)] tracking-wide ${language === 'bn' ? 'font-[var(--font-bengali-serif)]' : ''}`}
        >
          {t("hero.tagline")}
        </motion.p>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.8 }}
          className="mt-12"
        >
          <Link
            href="/music"
            className="group relative inline-flex items-center gap-3 px-8 py-4 border border-[var(--gold)] text-[var(--gold)] text-sm tracking-widest uppercase overflow-hidden transition-colors duration-300 hover:text-[var(--charcoal)]"
          >
            <span className="absolute inset-0 bg-[var(--gold)] translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out" />
            <Play className="relative z-10 w-4 h-4" />
            <span className={`relative z-10 ${language === 'bn' ? 'font-[var(--font-bengali)]' : ''}`}>
              {t("hero.listen")}
            </span>
          </Link>
        </motion.div>
      </div>

      {/* Unmute Button */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        onClick={toggleMute}
        className="absolute top-1/2 right-6 -translate-y-1/2 flex items-center gap-2 px-4 py-2 rounded-full border border-[var(--warm-white)]/20 text-[var(--warm-white)]/60 hover:text-[var(--gold)] hover:border-[var(--gold)]/40 transition-all duration-300"
      >
        {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
        <span className={`text-xs tracking-wider ${language === 'bn' ? 'font-[var(--font-bengali)]' : ''}`}>
          {t("hero.unmute")}
        </span>
      </motion.button>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
      >
        <span className={`text-xs tracking-widest uppercase text-[var(--warm-gray)] ${language === 'bn' ? 'font-[var(--font-bengali)]' : ''}`}>
          {t("hero.scroll")}
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="w-5 h-5 text-[var(--gold)]" />
        </motion.div>
      </motion.div>
    </section>
  )
}

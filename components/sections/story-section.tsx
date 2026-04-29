"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"
import { useLanguage } from "@/lib/i18n"

const storyChapters = [
  {
    key: "origins",
    image: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?q=80&w=1200&auto=format&fit=crop",
    quote: { en: "It started with a borrowed guitar and a dream.", bn: "একটি ধার করা গিটার এবং একটি স্বপ্ন দিয়ে শুরু।" },
  },
  {
    key: "sound",
    image: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?q=80&w=1200&auto=format&fit=crop",
    quote: { en: "The sound found me. I just learned to listen.", bn: "ধ্বনি আমাকে খুঁজে পেয়েছে। আমি শুধু শুনতে শিখেছি।" },
  },
  {
    key: "stage",
    image: "https://images.unsplash.com/photo-1501612780327-45045538702b?q=80&w=1200&auto=format&fit=crop",
    quote: { en: "Every stage is a conversation with the universe.", bn: "প্রতিটি মঞ্চ মহাবিশ্বের সাথে একটি কথোপকথন।" },
  },
  {
    key: "future",
    image: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=1200&auto=format&fit=crop",
    quote: { en: "The best songs are yet to be written.", bn: "সেরা গানগুলো এখনও লেখা হয়নি।" },
  },
]

export function StorySection() {
  const { t, language } = useLanguage()
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  })

  return (
    <section ref={containerRef} className="relative bg-[var(--charcoal)]">
      {/* Section Header */}
      <div className="sticky top-0 h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.h2
            style={{ 
              scale: useTransform(scrollYProgress, [0, 0.1], [1, 0.8]),
              opacity: useTransform(scrollYProgress, [0, 0.15], [1, 0])
            }}
            className="font-serif text-[12vw] md:text-[8vw] italic text-[var(--warm-white)]/10 select-none"
          >
            The Story
          </motion.h2>
        </div>
      </div>

      {/* Story Chapters */}
      <div className="relative -mt-screen">
        {storyChapters.map((chapter, index) => (
          <ChapterCard
            key={chapter.key}
            chapter={chapter}
            index={index}
            total={storyChapters.length}
            language={language}
            t={t}
          />
        ))}
      </div>
    </section>
  )
}

function ChapterCard({ 
  chapter, 
  index, 
  total, 
  language,
  t 
}: { 
  chapter: typeof storyChapters[0]
  index: number
  total: number
  language: "en" | "bn"
  t: (key: string) => string
}) {
  const cardRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"],
  })

  const y = useTransform(scrollYProgress, [0, 1], ["20%", "-20%"])
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0])
  const scale = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.9, 1, 1, 0.9])

  return (
    <div 
      ref={cardRef}
      className="relative h-screen flex items-center justify-center px-6"
    >
      <motion.div
        style={{ y, opacity, scale }}
        className="relative w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
      >
        {/* Image */}
        <div className={`relative aspect-[4/5] overflow-hidden ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
          <motion.img
            src={chapter.image}
            alt={t(`story.${chapter.key}`)}
            className="w-full h-full object-cover"
            style={{
              scale: useTransform(scrollYProgress, [0.2, 0.8], [1.1, 1]),
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--charcoal)]/60 via-transparent to-transparent" />
        </div>

        {/* Text Content */}
        <div className={`space-y-6 ${index % 2 === 1 ? 'lg:order-1 lg:text-right' : ''}`}>
          <div className="flex items-center gap-4">
            <span className="text-[var(--gold)] font-mono text-sm">
              0{index + 1}
            </span>
            <span className="w-12 h-px bg-[var(--gold)]/40" />
            <span className="text-[var(--warm-gray)] text-xs tracking-widest uppercase">
              {t(`story.${chapter.key}`)}
            </span>
          </div>

          <blockquote className={`font-serif text-3xl md:text-4xl lg:text-5xl italic text-[var(--warm-white)] leading-tight ${language === 'bn' ? 'font-[var(--font-bengali-serif)]' : ''}`}>
            &ldquo;{chapter.quote[language]}&rdquo;
          </blockquote>

          {/* Progress Indicator */}
          <div className={`flex items-center gap-2 ${index % 2 === 1 ? 'lg:justify-end' : ''}`}>
            {Array.from({ length: total }).map((_, i) => (
              <div
                key={i}
                className={`w-8 h-1 rounded-full transition-colors duration-300 ${
                  i === index ? 'bg-[var(--gold)]' : 'bg-[var(--warm-white)]/20'
                }`}
              />
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  )
}

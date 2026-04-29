"use client"

import { useRef } from "react"
import { motion, useScroll, useTransform, MotionValue } from "framer-motion"
import Image from "next/image"
import { useLanguage } from "@/lib/i18n"

function useChapters() {
  const { t } = useLanguage()
  return [
    {
      img: "/story-bedroom.png",
      lines: [
        { text: t("story.ch1_l1"), italic: true, gold: true },
        { text: t("story.ch1_l2") },
        { text: t("story.ch1_l3") },
        { text: t("story.ch1_l4"), italic: true, muted: true },
      ],
    },
    {
      img: "/story-concert.png",
      lines: [
        { text: t("story.ch2_l1") },
        { text: t("story.ch2_l2"), italic: true },
        { text: t("story.ch2_l3") },
        { text: t("story.ch2_l4"), gold: true },
      ],
    },
    {
      img: "/story-studio.png",
      lines: [
        { text: t("story.ch3_l1") },
        { text: t("story.ch3_l2") },
        { text: t("story.ch3_l3"), italic: true, gold: true, big: true },
      ],
    },
    {
      img: "/album-cover.png",
      lines: [
        { text: t("story.ch4_l1"), muted: true, small: true },
        { text: t("story.ch4_l2"), italic: true, big: true },
      ],
    },
    {
      img: "/hero-bg.png",
      lines: [
        { text: t("story.ch5_l1"), muted: true, small: true },
        { text: t("story.ch5_l2"), italic: true, big: true },
      ],
    },
  ]
}

function Chapter({
  chapter,
  index,
  total,
  scrollYProgress,
}: {
  chapter: { img: string; lines: { text: string; italic?: boolean; gold?: boolean; muted?: boolean; big?: boolean; small?: boolean }[] }
  index: number
  total: number
  scrollYProgress: MotionValue<number>
}) {
  const segmentSize = 1 / total
  const start = index * segmentSize
  const end = start + segmentSize
  const fadeIn = start + segmentSize * 0.1
  const fadeOut = end - segmentSize * 0.1

  const opacity = useTransform(
    scrollYProgress,
    [start, fadeIn, fadeOut, end],
    [0, 1, 1, 0],
  )

  const scale = useTransform(
    scrollYProgress,
    [start, end],
    [1.04, 1.12],
  )

  return (
    <motion.div
      style={{ opacity }}
      className="absolute inset-0 flex items-center justify-center"
    >
      <motion.div style={{ scale }} className="absolute inset-0">
        <Image
          src={chapter.img}
          alt=""
          fill
          className="object-cover"
          sizes="100vw"

        />
        <div className="absolute inset-0 bg-[#09080A]/35" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#09080A]/20 via-transparent to-[#09080A]/50" />
        {/* Vignette */}
        <div className="absolute inset-0" style={{
          background: "radial-gradient(circle at center, transparent 50%, rgba(9,8,10,0.25) 100%)"
        }} />
      </motion.div>

      <div className="relative z-10 mx-auto max-w-[1100px] w-full px-6 lg:px-10">
        <div className="space-y-3 md:space-y-4">
          {chapter.lines.map((line, i) => {
            const lineStart = fadeIn + (i / chapter.lines.length) * (fadeOut - fadeIn) * 0.7
            const lineEnd = lineStart + segmentSize * 0.15
            return (
              <LineReveal
                key={i}
                line={line}
                start={lineStart}
                end={lineEnd}
                scrollYProgress={scrollYProgress}
              />
            )
          })}
        </div>
      </div>
    </motion.div>
  )
}

function LineReveal({
  line,
  start,
  end,
  scrollYProgress,
}: {
  line: { text: string; italic?: boolean; gold?: boolean; muted?: boolean; big?: boolean; small?: boolean }
  start: number
  end: number
  scrollYProgress: MotionValue<number>
}) {
  const opacity = useTransform(scrollYProgress, [start, end], [0, 1])
  const y = useTransform(scrollYProgress, [start, end], [20, 0])

  let cls = "font-display tracking-[-0.02em] leading-[1.05] text-shadow-hero "
  if (line.big) cls += "text-[clamp(56px,10vw,140px)] "
  else if (line.small) cls += "text-[clamp(18px,2vw,24px)] tracking-[0.2em] uppercase font-sans font-medium "
  else cls += "text-[clamp(36px,6vw,84px)] "
  if (line.italic) cls += "italic "
  if (line.gold) cls += "text-[#C9A227] "
  else if (line.muted) cls += "text-[#8A8274] "
  else cls += "text-[#EDE8DC] "

  return (
    <motion.div style={{ opacity, y }} className={cls}>
      {line.text}
    </motion.div>
  )
}

function ChapterDot({
  start,
  end,
  index,
  scrollYProgress,
}: {
  start: number
  end: number
  index: number
  scrollYProgress: MotionValue<number>
}) {
  const opacity = useTransform(scrollYProgress, [start, end], [0.3, 1])
  const scale = useTransform(scrollYProgress, [start, end], [1, 1.4])
  return (
    <motion.div className="flex items-center gap-3">
      <span className="text-[9px] tracking-[0.3em] text-[#8A8274] tabular-nums">
        0{index + 1}
      </span>
      <motion.span
        style={{ opacity, scale }}
        className="block h-px w-8 bg-[#C9A227] origin-left"
      />
    </motion.div>
  )
}

export function ScrollStory() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  })
  const chapters = useChapters()
  const { t } = useLanguage()

  return (
    <section
      ref={ref}
      id="story"
      className="relative bg-[#09080A]"
      style={{ height: `${chapters.length * 100}vh` }}
    >
      {/* Pinned viewport */}
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {chapters.map((chapter, i) => (
          <Chapter
            key={i}
            chapter={chapter}
            index={i}
            total={chapters.length}
            scrollYProgress={scrollYProgress}
          />
        ))}

        {/* Chapter indicator */}
        <div className="absolute bottom-8 right-8 flex flex-col gap-2 z-20">
          {chapters.map((_, i) => {
            const segmentSize = 1 / chapters.length
            const start = i * segmentSize
            const end = start + segmentSize
            return (
              <ChapterDot
                key={i}
                start={start}
                end={end}
                index={i}
                scrollYProgress={scrollYProgress}
              />
            )
          })}
        </div>

        {/* Eyebrow label */}
        <div className="absolute top-8 left-8 z-20 flex items-center gap-4">
          <span className="w-8 h-px bg-[#C9A227]" />
          <span className="eyebrow">{t("story.eyebrow")}</span>
        </div>
      </div>
    </section>
  )
}

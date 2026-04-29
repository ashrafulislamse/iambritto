"use client"

import { useEffect, useRef, useState } from "react"
import { motion, useInView } from "framer-motion"
import Image from "next/image"
import { ArrowRight, ArrowUpRight } from "lucide-react"
import { useLanguage } from "@/lib/i18n"

function CountUp({
  to,
  decimals = 0,
  suffix = "",
  active,
}: {
  to: number
  decimals?: number
  suffix?: string
  active: boolean
}) {
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!active) return
    let raf = 0
    const start = performance.now()
    const dur = 1800
    const tick = (now: number) => {
      const elapsed = Math.min(1, (now - start) / dur)
      const eased = 1 - Math.pow(1 - elapsed, 3)
      setN(to * eased)
      if (elapsed < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [to, active])
  return <>{n.toFixed(decimals)}{suffix}</>
}

export function About() {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.3 })
  const { t } = useLanguage()

  const FACTS = [
    t("about.fact1"),
    t("about.fact2"),
    t("about.fact3"),
  ]

  const STATS = [
    { value: 12, suffix: "K+", label: t("about.stat1_label"), decimals: 0 },
    { value: 45, suffix: "K+", label: t("about.stat2_label"), decimals: 0 },
    { value: 15, suffix: "+", label: t("about.stat3_label"), decimals: 0 },
  ]

  return (
    <section
      ref={ref}
      id="about"
      className="relative bg-[#09080A] section-pad overflow-hidden ambient-gold"
    >
      {/* Ambient glow */}
      <div className="absolute bottom-[-200px] left-[-200px] w-[600px] h-[600px] pointer-events-none opacity-40">
        <div className="absolute inset-0 rounded-full" style={{
          background: "radial-gradient(circle, rgba(201,162,39,0.06) 0%, transparent 70%)"
        }} />
      </div>

      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Portrait */}
          <div className="lg:col-span-5 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="relative aspect-[3/4] overflow-hidden shine-hover"
            >
              <Image
                src="/about-portrait.png"
                alt="Britto, portrait"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"

              />
              {/* Gradient dissolve at bottom — keep it subtle */}
              <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#09080A]/70 to-transparent" />

              {/* Gold accent line */}
              <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-[#C9A227] via-[#C9A227]/50 to-transparent" />
            </motion.div>

            {/* Caption */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 }}
              className="absolute -bottom-6 left-4 right-4 flex justify-between items-end"
            >
              <div className="text-[10px] tracking-[0.3em] uppercase text-[#8A8274]">
                {t("about.caption")}
              </div>
              <div className="text-[10px] tracking-[0.3em] uppercase text-[#C9A227]">
                03 / {t("nav.about")}
              </div>
            </motion.div>
          </div>

          {/* Content */}
          <div className="lg:col-span-7 pt-4">
            {/* Eyebrow with line */}
            <div className="flex items-center gap-4 mb-8">
              <span className="w-8 h-px bg-[#C9A227]" />
              <p className="eyebrow">{t("about.eyebrow")}</p>
            </div>

            {/* 3 facts stagger */}
            <div className="space-y-6 md:space-y-8 mb-14">
              {FACTS.map((fact, i) => (
                <motion.div key={i} className="relative">
                  <motion.h3
                    initial={{ opacity: 0, y: 24 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{
                      delay: i * 0.18 + 0.2,
                      duration: 0.7,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className={`font-display text-[clamp(28px,4vw,52px)] leading-[1.08] tracking-[-0.02em] ${
                      i === FACTS.length - 1
                        ? "italic text-[#C9A227]"
                        : "text-[#EDE8DC]"
                    }`}
                  >
                    {fact}
                  </motion.h3>
                  {/* Subtle gold flash underline */}
                  <motion.div
                    initial={{ scaleX: 0, opacity: 0 }}
                    animate={inView ? { scaleX: 1, opacity: [0, 0.8, 0] } : {}}
                    transition={{ delay: i * 0.18 + 0.6, duration: 0.4 }}
                    className="h-px bg-[#C9A227] origin-left mt-3 max-w-[200px]"
                  />
                </motion.div>
              ))}
            </div>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.8, duration: 0.6 }}
              className="text-[15px] md:text-[16px] leading-[1.8] text-[#8A8274] max-w-[560px] mb-14 text-pretty"
            >
              {t("about.bio")}
            </motion.p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 md:gap-10 mb-10 pt-10 border-t border-white/[0.06]">
              {STATS.map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 12 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.9 + i * 0.1, duration: 0.6 }}
                >
                  <div className="font-display text-[clamp(36px,5vw,72px)] tracking-[-0.02em] leading-none text-[#EDE8DC]">
                    <CountUp
                      to={stat.value}
                      decimals={stat.decimals}
                      active={inView}
                    />
                    <span className="text-[#C9A227]">{stat.suffix}</span>
                  </div>
                  <div className="mt-2 text-[10px] tracking-[0.25em] uppercase text-[#8A8274] leading-tight">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 1.2, duration: 0.5 }}
              className="flex flex-wrap items-center gap-3"
            >
              <a href="#contact" data-cursor="button" className="btn-gold gold-glow">
                {t("about.book")}
                <ArrowUpRight size={14} />
              </a>
              <a href="#music" data-cursor="button" className="btn-ghost">
                {t("about.his_music")}
                <ArrowRight size={14} />
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}

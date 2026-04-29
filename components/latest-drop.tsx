"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { Play, ArrowUpRight } from "lucide-react"
import { useLanguage } from "@/lib/i18n"

export function LatestDrop({
  onPlay,
}: {
  onPlay: (track: { album: string; title: string; cover: string }) => void
}) {
  const { t } = useLanguage()

  return (
    <section className="relative bg-[#09080A] section-pad overflow-hidden border-t border-white/[0.06]">
      {/* Ambient glow */}
      <div className="absolute top-[-200px] left-1/2 -translate-x-1/2 w-[800px] h-[800px] pointer-events-none">
        <div className="absolute inset-0 rounded-full" style={{
          background: "radial-gradient(circle, rgba(201,162,39,0.04) 0%, transparent 70%)"
        }} />
      </div>

      <div className="relative mx-auto max-w-[1400px] px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 items-center">
          {/* Cover */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            <div className="relative aspect-square overflow-hidden shine-hover gold-glow">
              <Image
                src="/album-cover.png"
                alt="Echoes & Embers album cover"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"

                data-cursor="drag"
              />
              <div className="absolute inset-0 ring-1 ring-inset ring-white/5" />
            </div>

            {/* Floating metadata */}
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="absolute -top-3 -right-3 bg-[#09080A] border border-[#C9A227] px-4 py-2 hidden md:block"
            >
              <div className="text-[10px] tracking-[0.3em] uppercase text-[#C9A227]">
                {t("common.new")} · 2026
              </div>
            </motion.div>

            {/* Gold corner accent */}
            <div className="absolute top-0 left-0 w-12 h-12 border-t border-l border-[#C9A227]/30 pointer-events-none" />
            <div className="absolute bottom-0 right-0 w-12 h-12 border-b border-r border-[#C9A227]/30 pointer-events-none" />
          </motion.div>

          {/* Info */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="flex items-center gap-4 mb-6"
            >
              <span className="w-8 h-px bg-[#C9A227]" />
              <span className="eyebrow">{t("latest.eyebrow")}</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.7 }}
              className="font-display text-[clamp(48px,7vw,96px)] leading-[0.95] tracking-[-0.03em] text-[#EDE8DC] mb-6 text-shadow-hero"
            >
              Echoes &amp;
              <br />
              <span className="italic text-[#C9A227]">Embers.</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="text-[15px] md:text-[16px] leading-[1.8] text-[#8A8274] max-w-[480px] mb-10"
            >
              {t("latest.desc")}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="flex flex-wrap gap-3 items-center mb-10"
            >
              <button
                onClick={() =>
                  onPlay({
                    album: "Echoes & Embers",
                    title: "Threshold",
                    cover: "/album-cover.png",
                  })
                }
                data-cursor="button"
                className="btn-gold gold-glow"
              >
                <Play size={12} fill="currentColor" />
                {t("latest.play")}
              </button>
              <a href="https://youtube.com/@iambritto" target="_blank" rel="noopener noreferrer" data-cursor="button" className="btn-ghost">
                <ArrowUpRight size={14} />
                YouTube
              </a>
            </motion.div>

            {/* Stats row */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="grid grid-cols-3 gap-6 pt-8 border-t border-white/[0.06]"
            >
              <Stat label={t("latest.tracks")} value="11" />
              <Stat label={t("latest.length")} value="48m" />
              <Stat label={t("latest.producers")} value="03" />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <div className="font-display text-[clamp(28px,3.5vw,42px)] tracking-[-0.02em] leading-none text-[#EDE8DC] tabular-nums">
        {value}
      </div>
      <div className="text-[10px] tracking-[0.25em] uppercase text-[#8A8274] mt-2">
        {label}
      </div>
    </div>
  )
}

"use client"

import { motion, useInView } from "framer-motion"
import { useRef, useEffect, useState } from "react"
import { useLanguage } from "@/lib/i18n"
import { ArrowRight } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

const stats = [
  { key: "monthly_listeners", value: 2400000, suffix: "" },
  { key: "shows_played", value: 342, suffix: "+" },
  { key: "years_active", value: 8, suffix: "" },
]

function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true })

  useEffect(() => {
    if (!isInView) return

    const duration = 1500
    const steps = 60
    const increment = value / steps
    let current = 0
    
    const timer = setInterval(() => {
      current += increment
      if (current >= value) {
        setCount(value)
        clearInterval(timer)
      } else {
        setCount(Math.floor(current))
      }
    }, duration / steps)

    return () => clearInterval(timer)
  }, [isInView, value])

  const formatNumber = (num: number) => {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + "M"
    }
    if (num >= 1000) {
      return (num / 1000).toFixed(0) + "K"
    }
    return num.toString()
  }

  return (
    <span ref={ref} className="count-up">
      {formatNumber(count)}{suffix}
    </span>
  )
}

export function AboutSection() {
  const { t, language } = useLanguage()

  const facts = [
    { key: "about.fact1" },
    { key: "about.fact2" },
    { key: "about.fact3" },
  ]

  return (
    <section className="relative py-32 bg-[var(--surface)] overflow-hidden">
      {/* Decorative Element */}
      <div className="absolute top-0 right-0 w-1/2 h-full opacity-5">
        <div className="absolute inset-0 bg-gradient-to-l from-[var(--gold)] to-transparent" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Portrait Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative aspect-[3/4] overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1516280440614-37939bbacd81?q=80&w=1200&auto=format&fit=crop"
                alt="Britto - Artist Portrait"
                fill
                className="object-cover grayscale hover:grayscale-0 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--surface)] via-transparent to-transparent" />
            </div>

            {/* Floating Quote */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="absolute -bottom-8 -right-8 md:right-8 max-w-xs p-6 glass-panel rounded-lg"
            >
              <p className={`font-serif text-lg italic text-[var(--warm-white)] ${language === 'bn' ? 'font-[var(--font-bengali-serif)]' : ''}`}>
                {language === 'bn' 
                  ? '"সঙ্গীত আমার ভাষা, মঞ্চ আমার ঘর।"'
                  : '"Music is my language, the stage is my home."'
                }
              </p>
            </motion.div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-10"
          >
            {/* Section Header */}
            <div>
              <span className="text-xs tracking-[0.3em] uppercase text-[var(--gold)]">
                Biography
              </span>
              <h2 className={`mt-4 font-serif text-5xl md:text-6xl italic text-[var(--warm-white)] ${language === 'bn' ? 'font-[var(--font-bengali-serif)]' : ''}`}>
                {t("about.title")}
              </h2>
            </div>

            {/* 3 Facts */}
            <div className="space-y-6">
              {facts.map((fact, index) => (
                <motion.div
                  key={fact.key}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + index * 0.1, duration: 0.6 }}
                  className="flex items-start gap-4"
                >
                  <span className="flex-shrink-0 w-8 h-8 rounded-full border border-[var(--gold)] flex items-center justify-center text-[var(--gold)] text-sm font-mono">
                    {index + 1}
                  </span>
                  <p className={`font-serif text-2xl md:text-3xl italic text-[var(--warm-white)] leading-tight ${language === 'bn' ? 'font-[var(--font-bengali-serif)]' : ''}`}>
                    {t(fact.key)}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* Brief Bio */}
            <p className={`text-[var(--warm-gray)] leading-relaxed ${language === 'bn' ? 'font-[var(--font-bengali)]' : ''}`}>
              {language === 'bn'
                ? 'ব্রিত্তো একজন বাংলাদেশি শিল্পী যিনি ঐতিহ্যবাহী সুর এবং আধুনিক ইলেকট্রনিক সাউন্ডকে মিশিয়ে এক অনন্য সংগীত জগৎ তৈরি করেছেন। তাঁর সংগীত সীমানা ছাড়িয়ে বিশ্বজুড়ে শ্রোতাদের হৃদয় স্পর্শ করেছে।'
                : 'Britto is a Bangladeshi artist who blends traditional melodies with modern electronic sounds to create a unique musical universe. His music transcends borders, touching hearts of listeners around the world.'
              }
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-6 border-t border-[var(--warm-white)]/10">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.key}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 + index * 0.1, duration: 0.6 }}
                  className="text-center"
                >
                  <div className="font-serif text-3xl md:text-4xl italic text-[var(--gold)]">
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  </div>
                  <div className={`mt-1 text-xs uppercase tracking-wider text-[var(--warm-gray)] ${language === 'bn' ? 'font-[var(--font-bengali)]' : ''}`}>
                    {t(`about.${stat.key}`)}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* CTA */}
            <Link
              href="/about"
              className="group inline-flex items-center gap-3 text-[var(--gold)] hover:text-[var(--gold-light)] transition-colors duration-300"
            >
              <span className={`text-sm tracking-wider ${language === 'bn' ? 'font-[var(--font-bengali)]' : ''}`}>
                {t("about.read_more")}
              </span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

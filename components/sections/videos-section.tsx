"use client"

import { motion, AnimatePresence } from "framer-motion"
import { useState } from "react"
import { useLanguage } from "@/lib/i18n"
import { Play, X } from "lucide-react"
import Image from "next/image"

const videos = [
  {
    id: 1,
    title: "Live at Madison Square Garden",
    titleBn: "ম্যাডিসন স্কোয়ার গার্ডেনে লাইভ",
    type: "Live Session",
    typeBn: "লাইভ সেশন",
    thumbnail: "https://images.unsplash.com/photo-1501612780327-45045538702b?q=80&w=1200&auto=format&fit=crop",
    duration: "4:32",
    featured: true,
  },
  {
    id: 2,
    title: "Nocturnal - Official Video",
    titleBn: "নক্টার্নাল - অফিসিয়াল ভিডিও",
    type: "Official Video",
    typeBn: "অফিসিয়াল ভিডিও",
    thumbnail: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?q=80&w=800&auto=format&fit=crop",
    duration: "3:45",
    featured: false,
  },
  {
    id: 3,
    title: "Behind the Scenes - World Tour",
    titleBn: "বিহাইন্ড দ্য সিনস - ওয়ার্ল্ড ট্যুর",
    type: "Behind the Scenes",
    typeBn: "বিহাইন্ড দ্য সিনস",
    thumbnail: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=800&auto=format&fit=crop",
    duration: "12:18",
    featured: false,
  },
  {
    id: 4,
    title: "Acoustic Session - Studio",
    titleBn: "অ্যাকুস্টিক সেশন - স্টুডিও",
    type: "Live Session",
    typeBn: "লাইভ সেশন",
    thumbnail: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?q=80&w=800&auto=format&fit=crop",
    duration: "5:21",
    featured: false,
  },
]

export function VideosSection() {
  const { language } = useLanguage()
  const [activeVideo, setActiveVideo] = useState<number | null>(null)
  const [hoveredId, setHoveredId] = useState<number | null>(null)

  const featuredVideo = videos.find(v => v.featured)
  const otherVideos = videos.filter(v => !v.featured)

  return (
    <section className="relative py-32 bg-[var(--charcoal)]">
      <div className="mx-auto max-w-7xl px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <span className="text-xs tracking-[0.3em] uppercase text-[var(--gold)]">
            Visual
          </span>
          <h2 className={`mt-4 font-serif text-5xl md:text-6xl italic text-[var(--warm-white)] ${language === 'bn' ? 'font-[var(--font-bengali-serif)]' : ''}`}>
            {language === 'bn' ? 'লাইভ ভিডিও' : 'Live Videos'}
          </h2>
        </motion.div>

        {/* Asymmetric Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Featured Video - Large */}
          {featuredVideo && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-2 lg:row-span-2"
            >
              <div
                className="group relative aspect-video overflow-hidden rounded-lg cursor-pointer"
                onMouseEnter={() => setHoveredId(featuredVideo.id)}
                onMouseLeave={() => setHoveredId(null)}
                onClick={() => setActiveVideo(featuredVideo.id)}
              >
                <Image
                  src={featuredVideo.thumbnail}
                  alt={language === 'bn' ? featuredVideo.titleBn : featuredVideo.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--charcoal)] via-[var(--charcoal)]/20 to-transparent" />
                
                {/* Play Button */}
                <div className={`absolute inset-0 flex items-center justify-center transition-opacity duration-300 ${hoveredId === featuredVideo.id ? 'opacity-100' : 'opacity-70'}`}>
                  <div className="w-20 h-20 rounded-full bg-[var(--gold)] flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300">
                    <Play className="w-8 h-8 text-[var(--charcoal)] ml-1" />
                  </div>
                </div>

                {/* Info */}
                <div className="absolute bottom-6 left-6 right-6">
                  <span className={`inline-block px-3 py-1 text-xs rounded-full bg-[var(--gold)]/20 text-[var(--gold)] mb-3 ${language === 'bn' ? 'font-[var(--font-bengali)]' : ''}`}>
                    {language === 'bn' ? featuredVideo.typeBn : featuredVideo.type}
                  </span>
                  <h3 className={`font-serif text-2xl md:text-3xl italic text-[var(--warm-white)] ${language === 'bn' ? 'font-[var(--font-bengali-serif)]' : ''}`}>
                    {language === 'bn' ? featuredVideo.titleBn : featuredVideo.title}
                  </h3>
                  <p className="mt-2 text-sm text-[var(--warm-gray)] font-mono">{featuredVideo.duration}</p>
                </div>
              </div>
            </motion.div>
          )}

          {/* Other Videos */}
          {otherVideos.map((video, index) => (
            <motion.div
              key={video.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 * (index + 1) }}
            >
              <div
                className="group relative aspect-video overflow-hidden rounded-lg cursor-pointer"
                onMouseEnter={() => setHoveredId(video.id)}
                onMouseLeave={() => setHoveredId(null)}
                onClick={() => setActiveVideo(video.id)}
              >
                <Image
                  src={video.thumbnail}
                  alt={language === 'bn' ? video.titleBn : video.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-[var(--charcoal)]/40 group-hover:bg-[var(--charcoal)]/60 transition-colors duration-300" />
                
                {/* Play Button */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-14 h-14 rounded-full bg-[var(--gold)] flex items-center justify-center">
                    <Play className="w-5 h-5 text-[var(--charcoal)] ml-0.5" />
                  </div>
                </div>

                {/* Duration Badge */}
                <div className="absolute top-3 right-3 px-2 py-1 rounded bg-[var(--charcoal)]/80 text-xs text-[var(--warm-white)] font-mono">
                  {video.duration}
                </div>

                {/* Info */}
                <div className="absolute bottom-4 left-4 right-4">
                  <span className={`text-xs text-[var(--gold)] ${language === 'bn' ? 'font-[var(--font-bengali)]' : ''}`}>
                    {language === 'bn' ? video.typeBn : video.type}
                  </span>
                  <h3 className={`mt-1 font-serif text-lg italic text-[var(--warm-white)] line-clamp-1 ${language === 'bn' ? 'font-[var(--font-bengali-serif)]' : ''}`}>
                    {language === 'bn' ? video.titleBn : video.title}
                  </h3>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Video Lightbox Modal */}
      <AnimatePresence>
        {activeVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--charcoal)]/95 backdrop-blur-xl p-6"
            onClick={() => setActiveVideo(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-5xl aspect-video bg-black rounded-lg overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Placeholder for video player */}
              <div className="absolute inset-0 flex items-center justify-center text-[var(--warm-gray)]">
                <div className="text-center">
                  <Play className="w-16 h-16 mx-auto mb-4 text-[var(--gold)]" />
                  <p className={language === 'bn' ? 'font-[var(--font-bengali)]' : ''}>
                    {language === 'bn' ? 'ভিডিও প্লেয়ার' : 'Video Player'}
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Close Button */}
            <button
              onClick={() => setActiveVideo(null)}
              className="absolute top-6 right-6 w-12 h-12 rounded-full border border-[var(--warm-white)]/20 flex items-center justify-center text-[var(--warm-white)] hover:border-[var(--gold)] hover:text-[var(--gold)] transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

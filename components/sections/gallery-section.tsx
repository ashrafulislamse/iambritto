"use client"

import { motion, AnimatePresence } from "framer-motion"
import { useState } from "react"
import { useLanguage } from "@/lib/i18n"
import { X, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react"
import Image from "next/image"

const galleryImages = [
  {
    id: 1,
    src: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?q=80&w=1200&auto=format&fit=crop",
    alt: "Britto performing on stage",
    altBn: "ব্রিত্তো মঞ্চে পরিবেশনা করছেন",
    category: "Live",
  },
  {
    id: 2,
    src: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?q=80&w=800&auto=format&fit=crop",
    alt: "Concert crowd",
    altBn: "কনসার্টের ভিড়",
    category: "Live",
  },
  {
    id: 3,
    src: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?q=80&w=800&auto=format&fit=crop",
    alt: "Studio session",
    altBn: "স্টুডিও সেশন",
    category: "Studio",
  },
  {
    id: 4,
    src: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?q=80&w=1200&auto=format&fit=crop",
    alt: "Recording equipment",
    altBn: "রেকর্ডিং যন্ত্রপাতি",
    category: "Studio",
  },
  {
    id: 5,
    src: "https://images.unsplash.com/photo-1501612780327-45045538702b?q=80&w=800&auto=format&fit=crop",
    alt: "Festival performance",
    altBn: "উৎসবে পরিবেশনা",
    category: "Live",
  },
  {
    id: 6,
    src: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=800&auto=format&fit=crop",
    alt: "DJ setup",
    altBn: "ডিজে সেটআপ",
    category: "Studio",
  },
  {
    id: 7,
    src: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=1200&auto=format&fit=crop",
    alt: "Night show",
    altBn: "রাতের শো",
    category: "Live",
  },
  {
    id: 8,
    src: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?q=80&w=800&auto=format&fit=crop",
    alt: "Backstage moments",
    altBn: "ব্যাকস্টেজ মুহূর্ত",
    category: "Backstage",
  },
]

export function GallerySection() {
  const { language } = useLanguage()
  const [selectedImage, setSelectedImage] = useState<number | null>(null)
  const [filter, setFilter] = useState<string>("All")

  const categories = ["All", "Live", "Studio", "Backstage"]
  
  const filteredImages = filter === "All" 
    ? galleryImages 
    : galleryImages.filter(img => img.category === filter)

  const currentIndex = selectedImage !== null 
    ? filteredImages.findIndex(img => img.id === selectedImage)
    : -1

  const goToNext = () => {
    if (currentIndex < filteredImages.length - 1) {
      setSelectedImage(filteredImages[currentIndex + 1].id)
    }
  }

  const goToPrev = () => {
    if (currentIndex > 0) {
      setSelectedImage(filteredImages[currentIndex - 1].id)
    }
  }

  return (
    <section className="relative py-32 bg-[var(--surface)]">
      <div className="mx-auto max-w-7xl px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12"
        >
          <div>
            <span className="text-xs tracking-[0.3em] uppercase text-[var(--gold)]">
              Archive
            </span>
            <h2 className={`mt-4 font-serif text-5xl md:text-6xl italic text-[var(--warm-white)] ${language === 'bn' ? 'font-[var(--font-bengali-serif)]' : ''}`}>
              {language === 'bn' ? 'ফটো গ্যালারি' : 'Photo Gallery'}
            </h2>
          </div>

          {/* Filter Tabs */}
          <div className="flex items-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 text-sm rounded-full transition-all duration-300 ${
                  filter === cat
                    ? 'bg-[var(--gold)] text-[var(--charcoal)]'
                    : 'border border-[var(--warm-white)]/20 text-[var(--warm-gray)] hover:border-[var(--gold)] hover:text-[var(--gold)]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Masonry Grid */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-4 space-y-4">
          {filteredImages.map((image, index) => (
            <motion.div
              key={image.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="break-inside-avoid group relative overflow-hidden rounded-lg cursor-pointer"
              onClick={() => setSelectedImage(image.id)}
            >
              <Image
                src={image.src}
                alt={language === 'bn' ? image.altBn : image.alt}
                width={600}
                height={400}
                className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105 grayscale group-hover:grayscale-0"
              />
              
              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-[var(--charcoal)]/0 group-hover:bg-[var(--charcoal)]/40 transition-colors duration-300 flex items-center justify-center">
                <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <ZoomIn className="w-8 h-8 text-[var(--warm-white)]" />
                </div>
              </div>

              {/* Category Badge */}
              <div className="absolute bottom-3 left-3 px-3 py-1 rounded-full bg-[var(--charcoal)]/80 backdrop-blur-sm text-xs text-[var(--warm-white)] opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                {image.category}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--charcoal)]/98 backdrop-blur-xl p-6"
            onClick={() => setSelectedImage(null)}
          >
            {/* Navigation - Previous */}
            {currentIndex > 0 && (
              <button
                onClick={(e) => { e.stopPropagation(); goToPrev() }}
                className="absolute left-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full border border-[var(--warm-white)]/20 flex items-center justify-center text-[var(--warm-white)] hover:border-[var(--gold)] hover:text-[var(--gold)] transition-colors z-10"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
            )}

            {/* Image */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative max-w-5xl max-h-[80vh] w-full"
              onClick={(e) => e.stopPropagation()}
            >
              {filteredImages.find(img => img.id === selectedImage) && (
                <Image
                  src={filteredImages.find(img => img.id === selectedImage)!.src}
                  alt={language === 'bn' 
                    ? filteredImages.find(img => img.id === selectedImage)!.altBn 
                    : filteredImages.find(img => img.id === selectedImage)!.alt
                  }
                  width={1200}
                  height={800}
                  className="w-full h-auto max-h-[80vh] object-contain rounded-lg"
                />
              )}
            </motion.div>

            {/* Navigation - Next */}
            {currentIndex < filteredImages.length - 1 && (
              <button
                onClick={(e) => { e.stopPropagation(); goToNext() }}
                className="absolute right-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full border border-[var(--warm-white)]/20 flex items-center justify-center text-[var(--warm-white)] hover:border-[var(--gold)] hover:text-[var(--gold)] transition-colors z-10"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            )}

            {/* Close Button */}
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-6 right-6 w-12 h-12 rounded-full border border-[var(--warm-white)]/20 flex items-center justify-center text-[var(--warm-white)] hover:border-[var(--gold)] hover:text-[var(--gold)] transition-colors"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Image Counter */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-sm text-[var(--warm-gray)] font-mono">
              {currentIndex + 1} / {filteredImages.length}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

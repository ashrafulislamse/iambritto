"use client"

import { useState, useEffect } from "react"
import { LanguageProvider } from "@/lib/i18n"
import { Loader } from "@/components/loader"
import { Cursor } from "@/components/cursor"
import { SmoothScroll } from "@/components/smooth-scroll"
import { Nav } from "@/components/nav"
import { Hero } from "@/components/hero"
import { LatestDrop } from "@/components/latest-drop"
import { ScrollStory } from "@/components/scroll-story"
import { MusicShelf } from "@/components/music-shelf"
import { Videos } from "@/components/videos"
import { About } from "@/components/about"

import { Newsletter } from "@/components/newsletter"
import { Contact } from "@/components/contact"
import { Messenger } from "@/components/messenger"
import { Footer } from "@/components/footer"
import { MiniPlayer, type NowPlaying } from "@/components/mini-player"

export default function HomePage() {
  const [revealed, setRevealed] = useState(false)
  const [nowPlaying, setNowPlaying] = useState<NowPlaying>(null)

  useEffect(() => {
    // Reveal nav and content after loader completes
    const t = setTimeout(() => setRevealed(true), 1900)
    return () => clearTimeout(t)
  }, [])

  return (
    <LanguageProvider>
      <Loader />
      <SmoothScroll />
      <Cursor />

      <Nav revealed={revealed} />

      <main className="relative">
        <Hero revealed={revealed} />
        <LatestDrop onPlay={setNowPlaying} />
        <ScrollStory />
        <MusicShelf onPlay={setNowPlaying} />
        <Videos />
        <About />

        <Newsletter />
        <Contact />
        <Footer onSecret={() => {}} />
      </main>

      <Messenger />
      <MiniPlayer track={nowPlaying} onClose={() => setNowPlaying(null)} />
    </LanguageProvider>
  )
}

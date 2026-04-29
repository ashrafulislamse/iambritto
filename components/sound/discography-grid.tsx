"use client"

import { Play, Library } from "lucide-react"

const albums = [
  {
    title: "Obsidian Pulse",
    type: "LP",
    tracks: 12,
    year: "2024",
    featured: true,
    image: "https://images.unsplash.com/photo-1571330735066-03aaa9429d89?q=80&w=2940&auto=format&fit=crop",
    isNew: true,
  },
  {
    title: "Void Echoes",
    type: "Single",
    year: "2023",
    image: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?q=80&w=2940&auto=format&fit=crop",
  },
  {
    title: "Neon Static",
    type: "EP",
    year: "2023",
    image: "https://images.unsplash.com/photo-1549490349-8643362247b5?q=80&w=2787&auto=format&fit=crop",
  },
  {
    title: "Circuit Breaker",
    type: "LP",
    year: "2022",
    image: "https://images.unsplash.com/photo-1478760329108-5c3ed9d495a0?q=80&w=2874&auto=format&fit=crop",
  },
]

export function DiscographyGrid() {
  return (
    <section className="grid grid-cols-1 md:grid-cols-12 gap-5 mb-20">
      {/* Featured Release */}
      <div className="md:col-span-8 group relative overflow-hidden rounded-2xl aspect-[16/9]">
        <img
          src={albums[0].image}
          alt={albums[0].title}
          className="absolute inset-0 w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-100"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
        <div className="absolute bottom-0 left-0 p-8 w-full flex justify-between items-end">
          <div>
            <div className="flex items-center gap-2 text-primary mb-3">
              <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
              <span className="font-mono text-xs uppercase tracking-[0.2em]">New Release</span>
            </div>
            <h3 className="text-4xl font-serif italic text-foreground">{albums[0].title}</h3>
            <p className="font-mono text-muted-foreground mt-2">
              {albums[0].type} • {albums[0].tracks} Tracks • {albums[0].year}
            </p>
          </div>
          <button className="bg-primary hover:bg-primary/90 text-primary-foreground w-16 h-16 rounded-full flex items-center justify-center transition-all scale-90 group-hover:scale-100 shadow-2xl">
            <Play className="w-6 h-6 fill-current" />
          </button>
        </div>
      </div>

      {/* Side Cards */}
      {albums.slice(1).map((album, index) => (
        <div
          key={album.title}
          className="md:col-span-4 group relative overflow-hidden rounded-2xl aspect-square"
        >
          <img
            src={album.image}
            alt={album.title}
            className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-all duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
          <div className="absolute bottom-0 left-0 p-6">
            <h4 className="text-2xl font-serif italic text-foreground">{album.title}</h4>
            <p className="font-mono text-xs text-muted-foreground uppercase tracking-widest mt-2">
              {album.type} • {album.year}
            </p>
          </div>
        </div>
      ))}

      {/* Archives Card */}
      <div className="md:col-span-4 group relative overflow-hidden rounded-2xl aspect-square bg-gradient-to-br from-primary/10 to-muted flex items-center justify-center p-8 cursor-pointer hover:from-primary/20 transition-all duration-300">
        <div className="text-center">
          <Library className="w-12 h-12 text-primary mx-auto mb-4" />
          <h4 className="text-xl font-serif italic text-foreground">Full Archives</h4>
          <p className="font-mono text-xs text-muted-foreground uppercase tracking-widest mt-2">
            Explore 48 Releases
          </p>
        </div>
      </div>
    </section>
  )
}

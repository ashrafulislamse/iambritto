"use client"

import { Heart, MoreHorizontal } from "lucide-react"

const tracks = [
  {
    number: "01",
    title: "Digital Horizon",
    album: "Obsidian Pulse",
    duration: "05:42",
    image: "https://images.unsplash.com/photo-1614149162883-504ce4d13909?q=80&w=2874&auto=format&fit=crop",
  },
  {
    number: "02",
    title: "Synthetic Soul",
    album: "Obsidian Pulse",
    duration: "04:15",
    image: "https://images.unsplash.com/photo-1557672172-298e090bd0f1?q=80&w=2787&auto=format&fit=crop",
  },
  {
    number: "03",
    title: "Midnight Protocol",
    album: "Void Echoes",
    duration: "06:21",
    image: "https://images.unsplash.com/photo-1550684376-efcbd6e3f031?q=80&w=2940&auto=format&fit=crop",
  },
  {
    number: "04",
    title: "Neural Cascade",
    album: "Neon Static",
    duration: "05:08",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2864&auto=format&fit=crop",
  },
]

export function TrackList() {
  return (
    <section className="max-w-4xl mx-auto">
      <h2 className="text-3xl font-serif italic mb-10 flex items-center">
        <span className="w-12 h-px bg-primary mr-4" />
        Trending Frequencies
      </h2>
      
      <div className="space-y-1">
        {tracks.map((track, index) => (
          <div
            key={track.title}
            className="group flex items-center justify-between p-4 rounded-xl hover:bg-muted/50 transition-all duration-300 cursor-pointer"
          >
            <div className="flex items-center gap-5">
              <span className="font-mono text-muted-foreground group-hover:text-primary transition-colors w-6">
                {track.number}
              </span>
              <div className="w-12 h-12 rounded-lg overflow-hidden bg-muted">
                <img
                  src={track.image}
                  alt={track.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <h5 className="text-foreground font-medium">{track.title}</h5>
                <p className="text-xs text-muted-foreground font-mono">{track.album}</p>
              </div>
            </div>
            
            <div className="flex items-center gap-6">
              <span className="font-mono text-xs text-muted-foreground">{track.duration}</span>
              <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button className="text-muted-foreground hover:text-primary transition-colors">
                  <Heart className="w-4 h-4" />
                </button>
                <button className="text-muted-foreground hover:text-primary transition-colors">
                  <MoreHorizontal className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

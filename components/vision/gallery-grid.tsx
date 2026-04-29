"use client"

import { Play, Maximize2 } from "lucide-react"

const galleryItems = [
  {
    type: "video",
    title: "Hyper-Reality Loop",
    subtitle: "Film 001",
    image: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?q=80&w=2940&auto=format&fit=crop",
    span: "col-span-1 md:col-span-8 md:row-span-3",
  },
  {
    type: "image",
    title: "Stage Presence",
    subtitle: "Tokyo",
    image: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=2940&auto=format&fit=crop",
    span: "col-span-1 md:col-span-4 md:row-span-2",
  },
  {
    type: "quote",
    title: "Every flicker of light is choreographed to the heartbeat of the sub-bass.",
    subtitle: "Technical Rider Excerpt",
    span: "col-span-1 md:col-span-4 md:row-span-1",
  },
  {
    type: "image",
    title: "Structural Voids",
    subtitle: "Design Language",
    image: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?q=80&w=2940&auto=format&fit=crop",
    span: "col-span-1 md:col-span-4 md:row-span-3",
  },
  {
    type: "image",
    title: "The Collective",
    subtitle: "Festival Archives",
    image: "https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?q=80&w=2874&auto=format&fit=crop",
    span: "col-span-1 md:col-span-8 md:row-span-2",
  },
]

export function GalleryGrid() {
  return (
    <section className="grid grid-cols-1 md:grid-cols-12 gap-4 auto-rows-[200px] md:auto-rows-[220px]">
      {galleryItems.map((item, index) => {
        if (item.type === "quote") {
          return (
            <div
              key={index}
              className={`${item.span} bg-card p-8 rounded-2xl flex flex-col justify-center border border-border/30`}
            >
              <svg className="w-8 h-8 text-secondary mb-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 17h-2v-6H9v-2h4v8zm0-10h-2V7h2v2z" />
              </svg>
              <p className="text-sm text-muted-foreground leading-relaxed italic">
                &ldquo;{item.title}&rdquo;
              </p>
              <div className="mt-4 border-t border-border/30 pt-4">
                <span className="font-mono text-[10px] uppercase text-muted-foreground/60 tracking-widest">
                  {item.subtitle}
                </span>
              </div>
            </div>
          )
        }

        return (
          <div
            key={index}
            className={`${item.span} relative overflow-hidden rounded-2xl group cursor-pointer`}
          >
            <img
              src={item.image}
              alt={item.title}
              className={`w-full h-full object-cover transition-all duration-700 ${
                item.type === "video" ? "group-hover:scale-105" : "grayscale group-hover:grayscale-0 group-hover:scale-105"
              }`}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent opacity-80" />
            
            {item.type === "video" && (
              <div className="absolute bottom-8 left-8 flex items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-primary/20 backdrop-blur-xl border border-primary/30 flex items-center justify-center hover:scale-110 transition-all cursor-pointer group-hover:bg-primary/30">
                  <Play className="w-6 h-6 text-primary fill-current" />
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-primary">{item.subtitle}</p>
                  <h3 className="font-serif text-2xl text-foreground italic">{item.title}</h3>
                </div>
              </div>
            )}

            {item.type === "image" && (
              <>
                <div className="absolute bottom-6 left-6 right-6">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground/60">
                    {item.subtitle}
                  </span>
                  <h3 className="font-serif italic text-xl lg:text-2xl text-foreground mt-1">{item.title}</h3>
                </div>
                <div className="absolute inset-0 flex items-center justify-center bg-background/40 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-all duration-300">
                  <button className="border border-foreground/30 px-6 py-3 font-mono text-xs uppercase tracking-widest hover:bg-foreground hover:text-background transition-all flex items-center gap-2">
                    <Maximize2 className="w-4 h-4" />
                    Expand
                  </button>
                </div>
              </>
            )}
          </div>
        )
      })}
    </section>
  )
}

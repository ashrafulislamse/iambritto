"use client"

import { ArrowRight, Ban, Globe } from "lucide-react"

const tourDates = [
  {
    date: "OCT 12",
    year: "2024",
    venue: "The Void Terminal",
    city: "Berlin, Germany",
    status: "limited",
  },
  {
    date: "OCT 28",
    year: "2024",
    venue: "Obscura Hall",
    city: "London, UK",
    status: "available",
  },
  {
    date: "NOV 05",
    year: "2024",
    venue: "Prism Stadium",
    city: "Tokyo, Japan",
    status: "sold_out",
  },
  {
    date: "DEC 19",
    year: "2024",
    venue: "Neon Horizon",
    city: "Los Angeles, USA",
    status: "presale",
  },
]

export function TourList() {
  return (
    <section className="lg:col-span-7">
      <div className="flex justify-between items-center mb-10">
        <h2 className="text-3xl font-serif italic">Nocturnal Dates</h2>
        <span className="font-mono text-xs tracking-[0.25em] text-muted-foreground">2024 CIRCUIT</span>
      </div>
      
      <div className="space-y-0">
        {tourDates.map((tour, index) => (
          <div
            key={index}
            className="group py-7 flex flex-col sm:flex-row sm:items-center border-b border-border/20 hover:bg-muted/30 transition-all px-4 -mx-4 rounded-xl cursor-pointer"
          >
            <div className="w-24 mb-3 sm:mb-0">
              <p className="font-mono text-sm text-secondary">{tour.date}</p>
              <p className="font-mono text-[10px] text-muted-foreground">{tour.year}</p>
            </div>
            
            <div className="flex-1 sm:px-8">
              <h3 className="text-xl lg:text-2xl font-serif">{tour.venue}</h3>
              <p className="text-sm text-muted-foreground">{tour.city}</p>
            </div>
            
            <div className="text-right mt-4 sm:mt-0">
              {tour.status === "available" && (
                <a href="#" className="inline-flex items-center text-xs font-mono uppercase tracking-widest text-primary hover:text-primary/80 transition-colors">
                  Available
                  <ArrowRight className="ml-2 w-4 h-4" />
                </a>
              )}
              {tour.status === "limited" && (
                <a href="#" className="inline-flex items-center text-xs font-mono uppercase tracking-widest text-secondary hover:text-secondary/80 transition-colors">
                  Limited Access
                  <ArrowRight className="ml-2 w-4 h-4" />
                </a>
              )}
              {tour.status === "presale" && (
                <a href="#" className="inline-flex items-center text-xs font-mono uppercase tracking-widest text-primary hover:text-primary/80 transition-colors">
                  Presale
                  <ArrowRight className="ml-2 w-4 h-4" />
                </a>
              )}
              {tour.status === "sold_out" && (
                <span className="inline-flex items-center text-xs font-mono uppercase tracking-widest text-muted-foreground/60 cursor-not-allowed">
                  Sold Out
                  <Ban className="ml-2 w-4 h-4" />
                </span>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Map Placeholder */}
      <div className="mt-14 p-8 bg-card rounded-2xl relative overflow-hidden h-56 flex items-center justify-center border border-border/30">
        <div className="absolute inset-0 opacity-20">
          <img
            src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2944&auto=format&fit=crop"
            alt="World map"
            className="w-full h-full object-cover grayscale"
          />
        </div>
        <div className="relative text-center">
          <Globe className="w-8 h-8 text-secondary mx-auto mb-4" />
          <p className="font-mono text-xs tracking-widest text-secondary mb-3 uppercase">Global Reach</p>
          <h4 className="text-xl font-serif italic">More dates unfolding soon.</h4>
        </div>
      </div>
    </section>
  )
}

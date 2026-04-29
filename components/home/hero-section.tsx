"use client"

import { Play, MapPin, Radio } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 px-6 lg:px-24 overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=2940&auto=format&fit=crop"
          alt="Concert stage with dramatic lighting"
          className="w-full h-full object-cover brightness-[0.35]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-background/40" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-20">
        {/* Main Content */}
        <div className="flex-1 text-center lg:text-left space-y-8">
          <div className="space-y-4">
            <p className="font-mono text-xs tracking-[0.3em] text-primary uppercase">
              The Nocturnal Stage
            </p>
            <h1 className="text-7xl sm:text-8xl lg:text-[10rem] font-serif italic font-bold leading-[0.9] tracking-tight text-foreground text-glow">
              BRITTO
            </h1>
          </div>
          
          <p className="text-lg lg:text-xl font-light text-muted-foreground leading-relaxed max-w-xl mx-auto lg:mx-0">
            A sensory descent into the architecture of sound. Experience the nocturnal stage where silence meets the frequency of the future.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center gap-4 pt-6">
            <button className="w-full sm:w-auto px-10 py-4 rounded-full bg-gradient-to-r from-primary to-primary/80 text-primary-foreground font-mono font-semibold text-sm tracking-wide hover:shadow-[0_0_40px_rgba(126,184,255,0.3)] transition-all duration-300 active:scale-95">
              Enter the Threshold
            </button>
            <button className="w-full sm:w-auto px-10 py-4 rounded-full border border-border/50 text-foreground font-mono font-medium text-sm tracking-wide hover:bg-muted transition-all duration-300">
              Latest Vision
            </button>
          </div>
        </div>

        {/* Featured Cards */}
        <div className="flex-shrink-0 w-full lg:w-96 space-y-5">
          {/* Current Broadcast Card */}
          <div className="p-7 rounded-2xl glass-panel">
            <p className="font-mono text-primary text-xs uppercase tracking-[0.25em] mb-4 flex items-center gap-2">
              <Radio className="w-3 h-3 animate-pulse" />
              Current Broadcast
            </p>
            <h3 className="font-serif italic text-2xl text-foreground mb-5">
              Midnight Sessions Vol. 04
            </h3>
            <div className="flex items-center gap-4 group cursor-pointer">
              <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                <Play className="w-5 h-5 fill-current" />
              </div>
              <div>
                <p className="text-sm font-mono text-foreground">LIVE FROM THE VOID</p>
                <p className="text-xs text-muted-foreground">12,408 listeners</p>
              </div>
            </div>
          </div>

          {/* Tour Card */}
          <div className="relative group overflow-hidden rounded-2xl h-56">
            <img
              src="https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?q=80&w=2940&auto=format&fit=crop"
              alt="Live concert"
              className="w-full h-full object-cover image-hover grayscale group-hover:grayscale-0"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/40 to-transparent" />
            <div className="absolute bottom-5 left-5 right-5">
              <span className="inline-flex items-center gap-1.5 bg-secondary/20 text-secondary text-[10px] px-3 py-1.5 rounded-full font-mono uppercase tracking-widest border border-secondary/30">
                <MapPin className="w-3 h-3" />
                Next Tour
              </span>
              <p className="font-serif italic text-xl mt-2">London O2 Academy</p>
            </div>
          </div>
        </div>
      </div>

      {/* Technical Metadata */}
      <div className="absolute bottom-12 left-6 lg:left-32 z-20 hidden md:flex gap-12 font-mono text-[10px] text-muted-foreground uppercase tracking-[0.4em]">
        <div className="flex flex-col">
          <span className="text-primary mb-1">LAT</span>
          <span>51.5074° N</span>
        </div>
        <div className="flex flex-col">
          <span className="text-primary mb-1">LONG</span>
          <span>0.1278° W</span>
        </div>
        <div className="flex flex-col">
          <span className="text-primary mb-1">BPM</span>
          <span>128.00</span>
        </div>
      </div>
    </section>
  )
}

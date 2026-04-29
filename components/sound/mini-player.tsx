"use client"

import { Play, SkipBack, SkipForward, Volume2, Repeat, Shuffle } from "lucide-react"

export function MiniPlayer() {
  return (
    <div className="fixed bottom-20 lg:bottom-0 left-0 lg:left-20 right-0 z-[55] px-4 pb-4 lg:px-8 lg:pb-8">
      <div className="max-w-5xl mx-auto glass-panel p-4 lg:p-5 rounded-2xl flex flex-col lg:flex-row items-center gap-4 lg:gap-8">
        {/* Track Info */}
        <div className="flex items-center gap-4 w-full lg:w-1/4">
          <div className="w-14 h-14 bg-muted rounded-xl overflow-hidden shadow-lg flex-shrink-0">
            <img
              src="https://images.unsplash.com/photo-1614149162883-504ce4d13909?q=80&w=2874&auto=format&fit=crop"
              alt="Current playing track"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="overflow-hidden">
            <h6 className="text-sm font-medium text-foreground truncate">Digital Horizon</h6>
            <p className="text-xs text-muted-foreground font-mono">Obsidian Pulse</p>
          </div>
        </div>

        {/* Controls */}
        <div className="flex-1 flex flex-col items-center gap-3">
          <div className="flex items-center gap-4">
            <button className="text-muted-foreground hover:text-foreground transition-colors hidden lg:block">
              <Shuffle className="w-4 h-4" />
            </button>
            <button className="text-muted-foreground hover:text-foreground transition-colors">
              <SkipBack className="w-5 h-5" />
            </button>
            <button className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center hover:bg-primary/90 transition-colors">
              <Play className="w-5 h-5 fill-current ml-0.5" />
            </button>
            <button className="text-muted-foreground hover:text-foreground transition-colors">
              <SkipForward className="w-5 h-5" />
            </button>
            <button className="text-muted-foreground hover:text-foreground transition-colors hidden lg:block">
              <Repeat className="w-4 h-4" />
            </button>
          </div>
          
          {/* Progress Bar */}
          <div className="w-full max-w-md flex items-center gap-3">
            <span className="text-[10px] font-mono text-muted-foreground">1:42</span>
            <div className="flex-1 h-1 bg-muted rounded-full overflow-hidden">
              <div className="w-1/3 h-full bg-primary rounded-full" />
            </div>
            <span className="text-[10px] font-mono text-muted-foreground">5:42</span>
          </div>
        </div>

        {/* Volume */}
        <div className="hidden lg:flex items-center gap-3 w-1/5 justify-end">
          <Volume2 className="w-4 h-4 text-muted-foreground" />
          <div className="w-24 h-1 bg-muted rounded-full overflow-hidden">
            <div className="w-2/3 h-full bg-primary rounded-full" />
          </div>
        </div>
      </div>
    </div>
  )
}

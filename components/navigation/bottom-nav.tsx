"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { Sparkles, AudioWaveform, Eye, Users } from "lucide-react"

const navItems = [
  { href: "/", label: "Threshold", icon: Sparkles },
  { href: "/sound", label: "Sound", icon: AudioWaveform },
  { href: "/vision", label: "Vision", icon: Eye },
  { href: "/connection", label: "Connection", icon: Users },
]

export function BottomNav() {
  const pathname = usePathname()

  return (
    <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 pb-6 pt-4 lg:hidden glass-panel rounded-t-3xl">
      {navItems.map((item) => {
        const isActive = pathname === item.href
        const Icon = item.icon
        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "flex flex-col items-center justify-center p-2 rounded-2xl transition-all duration-300",
              isActive
                ? "bg-primary/20 text-primary px-5"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            <Icon className={cn("w-5 h-5", isActive && "text-primary")} />
            <span className="font-mono text-[10px] uppercase tracking-widest mt-1">
              {item.label}
            </span>
          </Link>
        )
      })}
    </nav>
  )
}

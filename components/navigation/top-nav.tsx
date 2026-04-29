"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"

const navItems = [
  { href: "/", label: "Threshold" },
  { href: "/sound", label: "Sound" },
  { href: "/vision", label: "Vision" },
  { href: "/connection", label: "Connection" },
]

export function TopNav() {
  const pathname = usePathname()

  return (
    <header className="fixed top-0 left-0 w-full z-50 glass-panel">
      <div className="flex justify-between items-center px-6 lg:px-12 py-5">
        {/* Logo */}
        <Link href="/" className="group flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-primary/20 flex items-center justify-center border border-primary/30 group-hover:bg-primary/30 transition-colors">
            <span className="text-primary font-serif text-lg italic">B</span>
          </div>
          <span className="text-xl font-serif italic text-foreground hidden sm:block">
            Britto&apos;s World
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1">
          {navItems.map((item) => {
            const isActive = pathname === item.href
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "px-5 py-2.5 text-sm font-mono tracking-tight transition-all duration-300",
                  isActive
                    ? "text-primary bg-primary/10 rounded-full"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {item.label}
              </Link>
            )
          })}
        </nav>

        {/* CTA Button */}
        <button className="px-6 py-2.5 text-sm font-mono tracking-wide bg-gradient-to-r from-secondary to-secondary/80 text-secondary-foreground rounded-full hover:shadow-lg hover:shadow-secondary/20 transition-all duration-300 active:scale-95">
          VIP Access
        </button>
      </div>
    </header>
  )
}

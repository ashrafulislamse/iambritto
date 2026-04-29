"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { Home, Disc3, Image, Ticket, Sparkles } from "lucide-react"

const navItems = [
  { href: "/", label: "Home", icon: Home },
  { href: "/sound", label: "Discography", icon: Disc3 },
  { href: "/vision", label: "Gallery", icon: Image },
  { href: "/connection", label: "Tour", icon: Ticket },
]

export function SideNav() {
  const pathname = usePathname()

  return (
    <aside className="fixed left-0 top-0 h-full z-40 hidden lg:flex flex-col py-8 bg-[#0d0d0f]/95 backdrop-blur-2xl shadow-2xl w-20 hover:w-64 transition-all duration-500 group overflow-hidden border-r border-border/30">
      {/* Logo */}
      <div className="px-5 mb-10 flex items-center gap-4">
        <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center border border-primary/30 flex-shrink-0">
          <Sparkles className="w-5 h-5 text-primary" />
        </div>
        <span className="text-xl font-serif text-primary italic opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">
          Britto&apos;s World
        </span>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 space-y-2 px-3">
        {navItems.map((item) => {
          const isActive = pathname === item.href
          const Icon = item.icon
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-4 p-3.5 rounded-xl transition-all duration-300",
                isActive
                  ? "bg-primary/15 text-primary"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
              )}
            >
              <Icon className="w-5 h-5 flex-shrink-0" />
              <span className="font-mono text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">
                {item.label}
              </span>
            </Link>
          )
        })}
      </nav>

      {/* Footer CTA */}
      <div className="px-3">
        <button className="w-full flex items-center justify-center gap-3 bg-primary text-primary-foreground p-3.5 rounded-xl overflow-hidden hover:bg-primary/90 transition-colors">
          <Ticket className="w-5 h-5 flex-shrink-0" />
          <span className="font-mono text-xs uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
            Get Tickets
          </span>
        </button>
      </div>
    </aside>
  )
}

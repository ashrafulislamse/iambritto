import Link from "next/link"
import { Sparkles, Radio, Waves } from "lucide-react"

export function Footer() {
  return (
    <footer className="w-full bg-[#050506] border-t border-border/20 py-16 lg:py-20">
      <div className="max-w-6xl mx-auto px-6 lg:px-12">
        <div className="flex flex-col items-center justify-center space-y-6">
          {/* Logo */}
          <div className="font-serif text-xl text-muted-foreground italic">
            Britto&apos;s World
          </div>

          {/* Links */}
          <div className="flex gap-8">
            <Link
              href="#"
              className="font-mono text-xs text-muted-foreground hover:text-foreground transition-colors"
            >
              Privacy
            </Link>
            <Link
              href="#"
              className="font-mono text-xs text-muted-foreground hover:text-foreground transition-colors"
            >
              Terms
            </Link>
            <Link
              href="#"
              className="font-mono text-xs text-muted-foreground hover:text-foreground transition-colors"
            >
              Press Kit
            </Link>
          </div>

          {/* Social Icons */}
          <div className="flex gap-4 pt-4">
            <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center text-secondary hover:bg-muted/80 transition-colors cursor-pointer">
              <Sparkles className="w-4 h-4" />
            </div>
            <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center text-secondary hover:bg-muted/80 transition-colors cursor-pointer">
              <Radio className="w-4 h-4" />
            </div>
            <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center text-secondary hover:bg-muted/80 transition-colors cursor-pointer">
              <Waves className="w-4 h-4" />
            </div>
          </div>

          {/* Copyright */}
          <p className="font-mono text-xs text-muted-foreground/60 pt-4">
            © 2024 Britto&apos;s World. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

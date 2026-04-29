"use client"

import { useState } from "react"
import { Share2, Mail, ChevronDown } from "lucide-react"

export function ContactForm() {
  const [inquiryType, setInquiryType] = useState("Tour Booking")

  return (
    <section className="lg:col-span-5">
      <div className="sticky top-28 bg-card p-8 lg:p-10 rounded-3xl shadow-2xl border border-border/30">
        <h2 className="text-3xl font-serif italic mb-2">Direct Inquiry</h2>
        <p className="text-muted-foreground text-sm mb-10 leading-relaxed">
          For professional bookings, press kits, or private VIP experiences, please utilize the channel below.
        </p>
        
        <form className="space-y-6">
          <div className="space-y-2">
            <label className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground ml-1">
              Identity / Organization
            </label>
            <input
              type="text"
              placeholder="Your Name or Company"
              className="w-full bg-muted border-none rounded-xl px-5 py-4 text-foreground focus:ring-2 focus:ring-primary placeholder-muted-foreground/60 transition-all font-sans text-sm"
            />
          </div>
          
          <div className="space-y-2">
            <label className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground ml-1">
              Communication Channel
            </label>
            <input
              type="email"
              placeholder="Email Address"
              className="w-full bg-muted border-none rounded-xl px-5 py-4 text-foreground focus:ring-2 focus:ring-primary placeholder-muted-foreground/60 transition-all font-sans text-sm"
            />
          </div>
          
          <div className="space-y-2">
            <label className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground ml-1">
              Nature of Inquiry
            </label>
            <div className="relative">
              <select
                value={inquiryType}
                onChange={(e) => setInquiryType(e.target.value)}
                className="w-full bg-muted border-none rounded-xl px-5 py-4 text-foreground focus:ring-2 focus:ring-primary transition-all font-sans text-sm appearance-none cursor-pointer"
              >
                <option>Tour Booking</option>
                <option>Private Performance</option>
                <option>Press & Media</option>
                <option>Collaboration</option>
              </select>
              <ChevronDown className="absolute right-5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
            </div>
          </div>
          
          <div className="space-y-2">
            <label className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground ml-1">
              The Message
            </label>
            <textarea
              rows={4}
              placeholder="Detail your vision..."
              className="w-full bg-muted border-none rounded-xl px-5 py-4 text-foreground focus:ring-2 focus:ring-primary placeholder-muted-foreground/60 transition-all font-sans text-sm resize-none"
            />
          </div>
          
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-primary to-primary/80 text-primary-foreground font-mono py-5 rounded-full tracking-widest text-xs uppercase hover:shadow-[0_0_30px_rgba(126,184,255,0.25)] transition-all active:scale-[0.98] mt-4"
          >
            Establish Connection
          </button>
        </form>
        
        <div className="mt-10 flex justify-between items-center px-1">
          <div>
            <p className="font-mono text-[10px] text-muted-foreground/60 uppercase tracking-widest">Office</p>
            <p className="text-sm text-foreground">Berlin / London</p>
          </div>
          <div className="flex gap-3">
            <button className="w-10 h-10 rounded-full bg-muted flex items-center justify-center text-foreground hover:text-primary hover:bg-muted/80 transition-colors">
              <Share2 className="w-4 h-4" />
            </button>
            <button className="w-10 h-10 rounded-full bg-muted flex items-center justify-center text-foreground hover:text-primary hover:bg-muted/80 transition-colors">
              <Mail className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

"use client"

import { createContext, useContext, useState, useCallback, type ReactNode } from "react"

type Language = "en" | "bn"

interface Translations {
  [key: string]: {
    en: string
    bn: string
  }
}

export const translations: Translations = {
  // Navigation
  "nav.music": { en: "Music", bn: "সঙ্গীত" },
  "nav.story": { en: "Story", bn: "গল্প" },
  "nav.shows": { en: "Shows", bn: "শো" },
  "nav.about": { en: "About", bn: "পরিচয়" },
  "nav.contact": { en: "Contact", bn: "যোগাযোগ" },
  "nav.gallery": { en: "Gallery", bn: "গ্যালারি" },
  "nav.listen": { en: "Listen", bn: "শুনুন" },
  "nav.videos": { en: "Videos", bn: "ভিডিও" },
  
  // Hero
  "hero.eyebrow": { en: "Singer · Songwriter · Performer", bn: "শিল্পী · গীতিকার · পারফর্মার" },
  "hero.tagline": { en: "Some poetry, some songs — life goes on.", bn: "কিছু কবিতা কিছু গান, এই নিয়ে জীবন চলমান।" },
  "hero.listen": { en: "Listen Now", bn: "এখনই শুনুন" },
  "hero.watch": { en: "Watch Latest", bn: "সর্বশেষ দেখুন" },
  "hero.playing": { en: "Now Playing", bn: "বাজছে" },
  "hero.scroll": { en: "Scroll", bn: "স্ক্রল" },
  "hero.nowplaying_label": { en: "Now Playing", bn: "এখন বাজছে" },

  // Latest Drop
  "latest.eyebrow": { en: "Out now · Album", bn: "এখনই শুনুন · অ্যালবাম" },
  "latest.desc": {
    en: "Eleven tracks, three years, one room. Britto's most personal record yet — recorded almost entirely between midnight and dawn, and finished the morning he turned twenty-six.",
    bn: "এগারোটি গান, তিন বছর, একটি ঘর। বৃত্তর সবচেয়ে ব্যক্তিগত অ্যালবাম — প্রায় সম্পূর্ণটাই মধ্যরাত থেকে ভোরের মধ্যে রেকর্ড করা, ছাব্বিশ বছর হওয়ার সকালে শেষ হয়েছে।"
  },
  "latest.play": { en: "Play Album", bn: "অ্যালবাম চালান" },
  "latest.tracks": { en: "Tracks", bn: "ট্র্যাক" },
  "latest.length": { en: "Length", bn: "দৈর্ঘ্য" },
  "latest.producers": { en: "Producers", bn: "প্রযোজক" },

  // Music Section
  "music.eyebrow": { en: "01 · Discography", bn: "০১ · ডিস্কোগ্রাফি" },
  "music.title_the": { en: "The", bn: "" },
  "music.title_records": { en: "Records.", bn: "অ্যালবাম।" },
  "music.play": { en: "Play", bn: "চালান" },
  "music.pause": { en: "Pause", bn: "বিরতি" },
  "music.save": { en: "Save", bn: "সেভ" },
  "music.album": { en: "Album", bn: "অ্যালবাম" },
  "music.tracklist": { en: "Tracklist", bn: "ট্র্যাকলিস্ট" },
  "music.length_label": { en: "Length", bn: "দৈর্ঘ্য" },
  "music.listen_on_yt": { en: "Listen on YouTube", bn: "ইউটিউবে শুনুন" },

  // Story Section
  "story.eyebrow": { en: "The Story · Chapter", bn: "গল্প · অধ্যায়" },
  "story.ch1_l1": { en: "14 years old.", bn: "১৪ বছর বয়স।" },
  "story.ch1_l2": { en: "One mic.", bn: "একটি মাইক।" },
  "story.ch1_l3": { en: "No sleep.", bn: "ঘুম নেই।" },
  "story.ch1_l4": { en: "And everything to say.", bn: "আর বলার অনেক কিছু।" },
  "story.ch2_l1": { en: "First show. 23 people.", bn: "প্রথম শো। ২৩ জন।" },
  "story.ch2_l2": { en: "He forgot the second verse.", bn: "দ্বিতীয় স্তবক ভুলে গিয়েছিল।" },
  "story.ch2_l3": { en: "Played it twice anyway.", bn: "তবুও দুবার গেয়েছিল।" },
  "story.ch2_l4": { en: "Nobody left.", bn: "কেউ চলে যায়নি।" },
  "story.ch3_l1": { en: "Three years.", bn: "তিন বছর।" },
  "story.ch3_l2": { en: "One album.", bn: "একটি অ্যালবাম।" },
  "story.ch3_l3": { en: "Every lyric is true.", bn: "প্রতিটি কথা সত্য।" },
  "story.ch4_l1": { en: "ECHOES &", bn: "ECHOES &" },
  "story.ch4_l2": { en: "Embers.", bn: "Embers।" },
  "story.ch5_l1": { en: "This is", bn: "এটাই হলো" },
  "story.ch5_l2": { en: "what it sounds like.", bn: "সেই সুর।" },

  // Videos Section
  "videos.eyebrow": { en: "02 · Visual", bn: "০২ · ভিজ্যুয়াল" },
  "videos.title": { en: "motion.", bn: "গতি।" },
  "videos.title_in": { en: "In", bn: "" },
  "videos.yt_channel": { en: "YouTube channel", bn: "ইউটিউব চ্যানেল" },
  "videos.featured": { en: "Featured", bn: "ফিচার্ড" },

  // About Section
  "about.eyebrow": { en: "About the artist", bn: "শিল্পী সম্পর্কে" },
  "about.fact1": { en: "Started writing songs before he started school.", bn: "স্কুল শুরুর আগেই গান লেখা শুরু।" },
  "about.fact2": { en: "Every show he plays, the crowd grows.", bn: "প্রতিটি শো-তে ভিড় বাড়ে।" },
  "about.fact3": { en: "The music comes first. Always.", bn: "সঙ্গীতই প্রথম। সবসময়।" },
  "about.bio": {
    en: "Britto writes songs the way most people write letters — slow, late at night, knowing exactly who they're for. Based in Bangladesh, he's building something real — one song at a time, one show at a time, one fan at a time.",
    bn: "বৃত্ত গান লেখে যেভাবে মানুষ চিঠি লেখে — ধীরে, গভীর রাতে, জেনে ঠিক কার জন্য। বাংলাদেশে থেকে সে কিছু সত্যিকারের তৈরি করছে — একটি গান, একটি শো, একজন ভক্ত — এভাবেই।"
  },
  "about.stat1_label": { en: "YouTube Subscribers", bn: "ইউটিউব সাবস্ক্রাইবার" },
  "about.stat2_label": { en: "Facebook Followers", bn: "ফেসবুক ফলোয়ার" },
  "about.stat3_label": { en: "Live Shows", bn: "লাইভ শো" },
  "about.book": { en: "Book Britto", bn: "বুক করুন" },
  "about.his_music": { en: "His Music", bn: "তার সঙ্গীত" },
  "about.caption": { en: "B / Studio · MMXXVI", bn: "ব / স্টুডিও · ২০২৬" },

  // Tour Section
  "tour.eyebrow": { en: "04 · Live", bn: "০৪ · লাইভ" },
  "tour.title": { en: "Live Shows.", bn: "লাইভ শো।" },
  "tour.shows_count": { en: "shows", bn: "শো" },
  "tour.free_entry": { en: "Free Entry", bn: "বিনামূল্যে প্রবেশ" },
  "tour.invite_only": { en: "Invite Only", bn: "শুধু আমন্ত্রিত" },
  "tour.past": { en: "Past", bn: "শেষ হয়েছে" },
  "tour.upcoming": { en: "Upcoming", bn: "আসন্ন" },
  "tour.details": { en: "Details", bn: "বিস্তারিত" },
  "tour.event_page": { en: "Event Page", bn: "ইভেন্ট পেজ" },
  "tour.archive": { en: "Full show archive", bn: "সব শো দেখুন" },

  // Newsletter
  "newsletter.eyebrow": { en: "Newsletter · Inner circle", bn: "নিউজলেটার · ইনার সার্কেল" },
  "newsletter.title": { en: "The Britto Inner Circle.", bn: "বৃত্ত ইনার সার্কেল।" },
  "newsletter.subtitle": {
    en: "First to know. Exclusive sessions. Early access.",
    bn: "সবার আগে জানুন। এক্সক্লুসিভ সেশন। আগাম অ্যাক্সেস।"
  },
  "newsletter.subtitle2": { en: "No noise.", bn: "কোনো গোলমাল নেই।" },
  "newsletter.placeholder": { en: "Your email", bn: "আপনার ইমেইল" },
  "newsletter.join": { en: "Join", bn: "যোগ দিন" },
  "newsletter.unsubscribe": { en: "Unsubscribe any time", bn: "যেকোনো সময় আনসাবস্ক্রাইব করুন" },
  "newsletter.success": { en: "You're in.", bn: "আপনি এখন সদস্য।" },
  "newsletter.success_sub": { en: "Welcome to the inner circle.", bn: "ইনার সার্কেলে স্বাগতম।" },

  // Contact
  "contact.eyebrow": { en: "05 · Connection", bn: "০৫ · যোগাযোগ" },
  "contact.title_get": { en: "Get in", bn: "যোগাযোগ" },
  "contact.title_touch": { en: "touch.", bn: "করুন।" },
  "contact.industry": { en: "Industry / Press", bn: "ইন্ডাস্ট্রি / প্রেস" },
  "contact.out_there": { en: "Out there", bn: "সোশ্যাল মিডিয়া" },
  "contact.say_something": { en: "Say something", bn: "কিছু বলুন" },
  "contact.your_name": { en: "Your name", bn: "আপনার নাম" },
  "contact.your_message": { en: "A message — anything", bn: "যেকোনো বার্তা" },
  "contact.send": { en: "Send", bn: "পাঠান" },
  "contact.thanks": { en: "Thank you.", bn: "ধন্যবাদ।" },
  "contact.britto_reads": { en: "Britto reads everything.", bn: "বৃত্ত সব পড়ে।" },
  "contact.booking_info": { en: "For bookings & collaborations, email us at", bn: "বুকিং ও কোলাবের জন্য ইমেইল করুন" },
  "contact.sending": { en: "Sending...", bn: "পাঠানো হচ্ছে..." },
  "contact.error": { en: "Failed to send. Please try again.", bn: "পাঠাতে ব্যর্থ। আবার চেষ্টা করুন।" },

  // Messenger (floating contact form)
  "messenger.greeting": { en: "Drop a message — Britto reads everything personally.", bn: "একটি বার্তা দিন — বৃত্ত নিজে সব পড়ে।" },
  "messenger.ask_name": { en: "Your name", bn: "আপনার নাম" },
  "messenger.ask_email": { en: "Your email", bn: "আপনার ইমেইল" },
  "messenger.placeholder": { en: "Your message...", bn: "আপনার বার্তা..." },
  "messenger.name": { en: "Britto", bn: "বৃত্ত" },
  "messenger.status": { en: "Messages go directly to Britto", bn: "বার্তা সরাসরি বৃত্তর কাছে যায়" },
  "messenger.aria": { en: "Send a message to Britto", bn: "বৃত্তকে বার্তা পাঠান" },
  "messenger.close": { en: "Close", bn: "বন্ধ করুন" },
  "messenger.footer": { en: "Powered by iambritto.me", bn: "iambritto.me দ্বারা চালিত" },

  // Footer
  "footer.tagline": { en: "Some poetry, some songs — life goes on.", bn: "কিছু কবিতা কিছু গান, এই নিয়ে জীবন চলমান।" },
  "footer.back_top": { en: "Back to top", bn: "উপরে যান" },
  "footer.navigate": { en: "Navigate", bn: "নেভিগেট" },
  "footer.legal": { en: "Legal", bn: "আইনি" },
  "footer.connect": { en: "Connect", bn: "যোগাযোগ" },
  "footer.privacy": { en: "Privacy", bn: "গোপনীয়তা" },
  "footer.terms": { en: "Terms", bn: "শর্তাবলী" },
  "footer.press_kit": { en: "Press kit", bn: "প্রেস কিট" },
  "footer.booking": { en: "Booking", bn: "বুকিং" },
  "footer.copyright": { en: "© MMXXVI Britto — All rights reserved", bn: "© ২০২৬ বৃত্ত — সর্বস্বত্ব সংরক্ষিত" },
  "footer.designed_by": { en: "Designed & Developed by", bn: "ডিজাইন ও ডেভেলপ করেছেন" },
  "footer.author": { en: "Md Ashraful Islam", bn: "মোঃ আশরাফুল ইসলাম" },

  // Easter Egg
  "easter.found": { en: "You found the hidden track.", bn: "তুমি লুকানো ট্র্যাকটি খুঁজে পেয়েছো।" },
  "easter.for_you": { en: "This one's just for you.", bn: "এটা শুধু তোমার জন্য।" },

  // Mini Player
  "player.previous": { en: "Previous", bn: "আগের" },
  "player.next": { en: "Next", bn: "পরের" },
  "player.close": { en: "Close player", bn: "প্লেয়ার বন্ধ" },

  // Common
  "common.view_all": { en: "View All", bn: "সব দেখুন" },
  "common.close": { en: "Close", bn: "বন্ধ করুন" },
  "common.loading": { en: "Loading...", bn: "লোড হচ্ছে..." },
  "common.new": { en: "New", bn: "নতুন" },
  "common.featured": { en: "Featured", bn: "ফিচার্ড" },
}

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
  toggleLanguage: () => void
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("bn")

  const t = useCallback((key: string): string => {
    const translation = translations[key]
    if (!translation) return key
    return translation[language]
  }, [language])

  const toggleLanguage = useCallback(() => {
    setLanguage(prev => prev === "en" ? "bn" : "en")
  }, [])

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, toggleLanguage }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) {
    // Return a fallback when not inside LanguageProvider (e.g., server components)
    return {
      language: "bn" as Language,
      setLanguage: () => {},
      t: (key: string) => {
        const translation = translations[key]
        return translation ? translation.bn : key
      },
      toggleLanguage: () => {},
    }
  }
  return context
}

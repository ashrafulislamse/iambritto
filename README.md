<p align="center">
  <img src="public/favicon.png" width="80" alt="বৃত্ত Logo" />
</p>

<h1 align="center">বৃত্ত — iambritto.me</h1>

<p align="center">
  <strong>Official portfolio website of বৃত্ত (Britto)</strong><br/>
  Singer · Songwriter · Performer — Bangladesh 🇧🇩
</p>

<p align="center">
  <a href="https://iambritto.me">🌐 Live Site</a> ·
  <a href="https://youtube.com/@iambritto">▶️ YouTube</a> ·
  <a href="https://facebook.com/md.mehedi.hasan.771674">📘 Facebook</a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-16-black?style=flat-square&logo=next.js" alt="Next.js" />
  <img src="https://img.shields.io/badge/TypeScript-5-blue?style=flat-square&logo=typescript" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Framer_Motion-12-purple?style=flat-square" alt="Framer Motion" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-4-38bdf8?style=flat-square&logo=tailwindcss" alt="Tailwind" />
  <img src="https://img.shields.io/badge/License-MIT-green?style=flat-square" alt="License" />
</p>

---

## ✨ Features

| Feature | Description |
|---|---|
| 🌗 **Bilingual** | Full Bengali (বাংলা) & English support with one-click toggle |
| 🎨 **Cinematic Design** | Dark-gold editorial aesthetic with glassmorphism & micro-animations |
| 🖼️ **Parallax Hero** | Mouse-tracking background parallax with floating golden particles |
| 🎵 **Music Shelf** | Interactive album grid with inline audio player & equalizer bars |
| 📹 **Custom Video Player** | YouTube integration with branded thumbnails & lightbox overlay |
| 📖 **Scroll Story** | Parallax-driven storytelling chapters with cinematic imagery |
| 📬 **SMTP Contact Form** | Real email delivery via Nodemailer with reply-to support |
| 💬 **Floating Messenger** | Premium floating contact form with avatar & glass panel |
| 📰 **Newsletter** | Email subscription with animated success state |
| 🎯 **Custom Cursor** | Magnetic cursor with contextual states |
| 🔊 **Mini Player** | Persistent bottom audio player with progress bar |
| 🥚 **Easter Egg** | Hidden track discoverable in the footer |
| 📱 **Fully Responsive** | Optimized for mobile, tablet, and desktop |
| ⚡ **Performance** | Next.js App Router, image optimization, lazy loading |

## 🛠️ Tech Stack

```
Framework       Next.js 16 (App Router)
Language        TypeScript 5
Styling         Tailwind CSS v4
Animation       Framer Motion 12
Email           Nodemailer (SMTP)
Fonts           Cormorant Garamond + Inter (Google Fonts)
Deployment      Vercel / Any Node.js host
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/ashrafulislamse/iambritto.git
cd iambritto

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local
```

### Environment Variables

Create a `.env.local` file with the following:

```env
# SMTP Email Configuration
SMTP_HOST=your-smtp-host.com
SMTP_PORT=587
SMTP_USER=your-email@domain.com
SMTP_PASS=your-email-password
SMTP_FROM=noreply@iambritto.me
CONTACT_EMAIL=contact@iambritto.me
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run build
npm start
```

## 📁 Project Structure

```
iambritto/
├── app/
│   ├── api/contact/      # SMTP contact API route
│   ├── globals.css        # Design tokens & animations
│   ├── layout.tsx         # Root layout with fonts & metadata
│   └── page.tsx           # Main page composition
├── components/
│   ├── hero.tsx           # Parallax hero with stats card
│   ├── latest-drop.tsx    # Featured album section
│   ├── scroll-story.tsx   # Parallax story chapters
│   ├── music-shelf.tsx    # Album grid with audio player
│   ├── videos.tsx         # YouTube custom player
│   ├── about.tsx          # Artist bio & stats
│   ├── newsletter.tsx     # Email subscription
│   ├── contact.tsx        # Contact form & socials
│   ├── messenger.tsx      # Floating contact FAB
│   ├── nav.tsx            # Responsive navigation
│   ├── footer.tsx         # Modern footer with socials
│   ├── mini-player.tsx    # Persistent audio player
│   ├── cursor.tsx         # Custom magnetic cursor
│   └── loader.tsx         # Intro loading animation
├── lib/
│   └── i18n.tsx           # Translations (BN/EN)
└── public/
    ├── hero-bg.png        # Hero background
    ├── about-portrait.png # Artist portrait
    ├── album-*.png        # Album artwork
    ├── story-*.png        # Story chapter images
    └── favicon.png        # বৃ monogram favicon
```

## 🎨 Design System

| Token | Value | Usage |
|---|---|---|
| `--background` | `#09080A` | Page background (midnight) |
| `--foreground` | `#EDE8DC` | Primary text (warm white) |
| `--primary` | `#C9A227` | Gold accent color |
| `--secondary` | `#1A1825` | Card backgrounds |
| `--muted` | `#8A8274` | Secondary text |
| `--dark-muted` | `#4A4840` | Tertiary text |

## 🌐 Deployment

### Vercel (Recommended)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/ashrafulislamse/iambritto)

1. Import the repository on Vercel
2. Add environment variables in Project Settings
3. Deploy

### Other Platforms

Works with any platform supporting Next.js: Netlify, Railway, DigitalOcean, AWS Amplify, etc.

## 👤 Author

**Md Ashraful Islam**

- Portfolio: [ashrafulislam.me](https://ashrafulislam.me)
- GitHub: [@ashrafulislamse](https://github.com/ashrafulislamse)

## 📄 License

This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.

---

<p align="center">
  <strong>কিছু কবিতা কিছু গান, এই নিয়ে জীবন চলমান।</strong><br/>
  <em>Some poetry, some songs — life goes on.</em>
</p>

# Dogga Pavan Sekhar — AI Engineer Portfolio

A premium, production-ready personal portfolio website built with Next.js 15, Tailwind CSS, and Framer Motion.

## ✨ Features

- 🌑 Dark theme with glassmorphism and animated mesh backgrounds
- ⚡ Typing animation hero with parallax effects
- 📊 Animated skill bars with scroll-reveal
- 💼 Expandable experience timeline
- 🚀 Project gallery with search, filter, and detail modals
- 🏆 Achievements & certifications sections
- 📄 Resume download section with ATS badge
- ✉️ Contact form with toast notifications
- ⌨️ Command palette (Ctrl+K)
- 📈 Reading progress bar
- 🖱️ Cursor glow effect
- 📱 Fully responsive & mobile-optimized
- ♿ Accessible (keyboard nav, ARIA, reduced motion)
- 🔍 SEO-optimized with OpenGraph & Twitter Cards

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
npm start
```

## 📁 Project Structure

```
src/
├── app/               # Next.js App Router
│   ├── layout.tsx     # Root layout with metadata
│   ├── page.tsx       # Main page
│   └── globals.css    # Global styles + design tokens
├── components/
│   ├── layout/        # Navbar, Footer
│   ├── sections/      # Page sections
│   └── ui/            # Reusable UI components
└── data/
    └── portfolio.ts   # Single source of truth for all content
```

## 🛠️ Customization

All content is in `src/data/portfolio.ts`. Update the following exports:
- `personalInfo` — name, bio, links
- `skills` — skill categories and levels
- `experience` — work history
- `projects` — project details
- `education` — educational background
- `achievements` — awards and milestones
- `certifications` — credentials

## 📦 Deployment (Vercel)

1. Push to GitHub
2. Import repo in [Vercel](https://vercel.com)
3. Set environment variables from `.env.example`
4. Deploy

## 🧰 Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Notifications:** Sonner
- **Type Animation:** react-type-animation
- **Intersection Observer:** react-intersection-observer
- **Counter:** react-countup

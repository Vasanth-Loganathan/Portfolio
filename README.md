# 🚀 Personal Portfolio — Vasanth Logu

> IT Undergraduate · Full Stack Developer · ML Engineer

[![Next.js](https://img.shields.io/badge/Next.js-16-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react)](https://react.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-06B6D4?style=flat-square&logo=tailwindcss)](https://tailwindcss.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![Deployed on Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-000000?style=flat-square&logo=vercel)](https://vercel.com/)

Live site → **[vasanthlogu.vercel.app](https://vasanthlogu.vercel.app)**

---

## 📸 Preview

![Portfolio Preview](./public/preview.png)

---

## ✨ Features

- **Dark / light mode** — follows your OS setting, remembers your choice, no flash on load
- **Chat-style contact form** — conversational UI that emails me through the Resend API
- **⌘K / Ctrl+K command palette** — jump to sections, open the resume, switch theme, open socials
- **Filterable project grid** with 3D tilt cards and a detail modal for each project
- **Animated skill bars**, terminal-style about section and a text-scramble hero
- **Resume** — view in the browser or download with a proper filename
- **Developer doodle background**, custom crosshair cursor and a scroll progress bar
- **Accessible extras** — keyboard-navigable modal and palette, `prefers-reduced-motion` respected
- **Fully responsive** — mobile, tablet, desktop

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router, Turbopack) |
| Language | TypeScript |
| UI | React 19, Tailwind CSS 4, lucide-react, react-icons |
| Theming | next-themes |
| Fonts | Geist / Geist Mono (`next/font`) |
| Email | Resend API via a Next.js route handler |
| Analytics | Vercel Analytics |
| Package manager | pnpm |
| Deployment | Vercel |

---

## 📁 Project Structure

```
├── app/
│   ├── api/
│   │   ├── contact/route.ts        # Contact form → Resend email
│   │   └── resume/route.ts         # Resume download with a proper filename
│   ├── globals.css                 # Theme colours (light + dark) and base styles
│   ├── layout.tsx                  # Fonts, theme provider, background, cursor
│   └── page.tsx                    # Section order
├── components/
│   ├── hero.tsx · about.tsx · skills.tsx · currently-section.tsx
│   ├── projects.tsx                # ← project data lives here
│   ├── experience.tsx              # ← education / work data lives here
│   ├── contact.tsx · footer.tsx · navbar.tsx
│   ├── chat-contact-form.tsx       # Conversational contact form
│   ├── command-palette.tsx         # ⌘K palette
│   ├── project-filter.tsx · project-modal.tsx · project-card-3d-tilt.tsx
│   ├── animated-skill-bars.tsx · terminal-about.tsx · text-scramble.tsx
│   ├── theme-provider.tsx · theme-toggle.tsx
│   └── custom-cursor.tsx · doodle-background.tsx · scroll-progress.tsx
│       · scroll-restorer.tsx · live-status-badge.tsx
├── hooks/useScrollAnimation.ts     # Intersection Observer reveal-on-scroll
├── lib/
│   ├── resume.ts                   # View / download resume helpers
│   └── utils.ts                    # cn() class helper
└── public/                         # photo.jpg, preview.png, resume.pdf
```

---

## 🚀 Getting Started

Prerequisites: Node.js 20.9+, pnpm (`npm i -g pnpm`), and a free [Resend](https://resend.com) account for the contact form.

```bash
git clone https://github.com/Vasanth-Loganathan/Portfolio.git
cd Portfolio
pnpm install

# Contact form key (git-ignored)
echo "RESEND_API_KEY=re_xxxxxxxxxxxxxxxxxxxx" > .env.local

pnpm dev      # http://localhost:3000
```

Other scripts: `pnpm build`, `pnpm start`, `pnpm lint`.

---

## 📧 Contact Form Setup

1. Sign up at [resend.com](https://resend.com) and create an API key.
2. Put it in `.env.local` as `RESEND_API_KEY` for local development.
3. Add the same key in **Vercel → Project → Settings → Environment Variables**.
4. The recipient (`to`) and sender (`from`) are set in `app/api/contact/route.ts`.

---

## 🌍 Deployment

Deployed on **Vercel** — every push to `main` deploys automatically. Remember to set `RESEND_API_KEY` in the Vercel project's environment variables.

---

## 🎨 Where to Change Things

| What | Where |
|---|---|
| Name, roles, tagline | `components/hero.tsx` |
| Bio and stats | `components/about.tsx`, `components/terminal-about.tsx` |
| Skills | `components/skills.tsx` |
| "What I'm up to" cards | `components/currently-section.tsx` |
| Projects | `components/projects.tsx` (filter buttons: `components/project-filter.tsx`) |
| Education / work | `components/experience.tsx` |
| Social links and email | `components/contact.tsx`, `components/command-palette.tsx` |
| Resume | replace `public/resume.pdf` |
| Colours | CSS variables in `app/globals.css` |
| Page title and description | `app/layout.tsx` |

---

<p align="center">
  Built with ❤️ by <a href="https://vasanthlogu.vercel.app">Vasanth Logu</a>
</p>

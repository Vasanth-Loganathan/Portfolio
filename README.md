# 🚀 Personal Portfolio — Vasanth Logu

> Software Engineer · incoming Analyst at BNY · Full stack · ML · Cloud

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

- **Cloud-console design** — the portfolio is laid out like an ops dashboard: KPI tiles, a services table, an activity log
- **Services** — every project as a "service" with status (live / source), key metric, and a detail panel showing its pipeline, stats and stack
- **Experience** — internships with impact bullets (BNY, Cogensoft) and education
- **Repositories** — every other public GitHub repo, fetched from the GitHub API and refreshed daily
- **Stack** — grouped tools with brand icons; select one to trace where it was actually used (internships, projects, repos)
- **Contact form** — name, email, message; delivered to my inbox through the Resend API
- **⌘K / Ctrl+K command palette** — jump to sections, open the resume, switch theme, open socials
- **Dark (default) and light themes** — remembered between visits, no flash on load
- **SEO** — Open Graph / Twitter cards, sitemap, robots.txt, Person structured data
- **Responsive and accessible** — section tabs on mobile, keyboard-friendly, `prefers-reduced-motion` respected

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
│   ├── globals.css                 # Console theme (light + dark tokens) and motion
│   ├── layout.tsx                  # Fonts, theme provider, SEO metadata
│   ├── page.tsx                    # Page layout: top bar, sidebar, sections
│   ├── robots.ts · sitemap.ts
├── components/
│   ├── top-bar.tsx · side-nav.tsx  # Header (status, ⌘K, theme) and section navigation
│   ├── overview.tsx                # Name, role, resume buttons, KPI tiles
│   ├── experience.tsx · services.tsx · repositories.tsx · stack.tsx · activity-log.tsx
│   ├── contact.tsx · contact-form.tsx
│   ├── command-palette.tsx · theme-toggle.tsx · theme-provider.tsx
│   └── panel.tsx · footer.tsx · scroll-restorer.tsx
├── lib/
│   ├── portfolio.ts                # ← ALL portfolio content lives here
│   ├── github.ts                   # Fetches the repo list (daily revalidation)
│   ├── site.ts                     # SEO facts (URL, title, description)
│   ├── resume.ts                   # View / download resume helpers
│   └── utils.ts                    # cn() class helper
└── public/                         # preview.png (link preview), resume.pdf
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
| Name, role, tagline, status, social links | `lib/portfolio.ts` → `profile` |
| KPI tiles | `lib/portfolio.ts` → `kpis` |
| Experience / education | `lib/portfolio.ts` → `experience` |
| Projects | `lib/portfolio.ts` → `services` |
| Other repos (fallback copy + stack evidence) | `lib/portfolio.ts` → `repos` |
| Skills | `lib/portfolio.ts` → `stack` (icons in `components/stack.tsx`) |
| Activity log | `lib/portfolio.ts` → `activity` |
| Page title, description, link preview | `lib/site.ts` (+ `public/preview.png`) |
| Colours | CSS variables in `app/globals.css` |
| Resume | replace `public/resume.pdf` |

---

<p align="center">
  Built with ❤️ by <a href="https://vasanthlogu.vercel.app">Vasanth Logu</a>
</p>

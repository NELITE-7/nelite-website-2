# NELITE Website

Built with **Next.js 14** · **Tailwind CSS** · **Next.js API Routes**

---

## Getting Started

### 1. Install dependencies
```bash
npm install
```

### 2. Run in development
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000)

### 3. Build for production
```bash
npm run build
npm run start
```

---

## Project Structure

```
nelite-website/
├── app/
│   ├── layout.jsx          ← Root layout (fonts, Navbar, Footer, Background)
│   ├── globals.css         ← Design system (animations, utilities)
│   ├── page.jsx            ← Home
│   ├── about/page.jsx
│   ├── solutions/page.jsx
│   ├── innovation/page.jsx
│   ├── products/page.jsx
│   ├── careers/page.jsx
│   ├── blog/page.jsx
│   ├── partnerships/page.jsx
│   ├── contact/page.jsx    ← Contact form (client component)
│   ├── legal/page.jsx      ← Privacy + Terms tabs
│   └── api/
│       └── contact/
│           └── route.js    ← Next.js API route for form submission
├── components/
│   ├── Navbar.jsx          ← Responsive navigation
│   ├── Footer.jsx
│   ├── AmbientBackground.jsx  ← Animated mesh gradient background
│   └── PageHero.jsx        ← Reusable inner page hero
├── tailwind.config.js
├── next.config.mjs
└── package.json
```

---

## Background System

`AmbientBackground.jsx` uses **pure CSS animated gradient orbs** — no canvas, no JS loop.
Technique: absolutely-positioned divs with `filter: blur()` and CSS keyframe animations.
Very long durations (28s–40s) keep movement slow and professional.

### Color palette
| Token       | Value      | Use                     |
|-------------|------------|-------------------------|
| `n-bg`      | `#040e20`  | Page base (deep navy)   |
| `n-bg2`     | `#060f26`  | Cards & sections        |
| `n-cyan`    | `#00d4ff`  | Primary accent          |
| `n-blue`    | `#1d69ff`  | Electric blue accent    |
| `n-teal`    | `#00b4c8`  | Teal accent             |
| `n-violet`  | `#6c3fff`  | Soft purple accent      |
| `n-green`   | `#00ff88`  | Success / live status   |
| `n-muted`   | `#7aa3bc`  | Body / secondary text   |

---

## Contact Form

The form at `/contact` submits to `/api/contact`.
Current behavior: **logs to console** (ready for production).

To activate email delivery, uncomment **Option B** in `app/api/contact/route.js`
and add your email provider key to `.env.local`:

```env
RESEND_API_KEY=re_xxxxxxxxxxxx
```

To persist to **Supabase**, uncomment **Option C** and add:

```env
SUPABASE_URL=https://xxxx.supabase.co
SUPABASE_ANON_KEY=eyJxxxxxx
```

---

## Deployment

Deploy to **Vercel** (recommended for Next.js):

```bash
npx vercel
```

Or push to GitHub and connect to [vercel.com](https://vercel.com).

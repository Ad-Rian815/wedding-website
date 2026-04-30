# 💍 Sarah & Michael — Wedding Website

A fully responsive, luxury wedding invitation & RSVP website built with **Next.js 14**, **TailwindCSS**, **Framer Motion**, **Supabase**, and **Resend**.

---

## ✨ Features

- 🎬 Cinematic hero with animated text reveal
- 📖 Our Story — interactive timeline
- 📍 Event details with map links & add-to-calendar
- ⏱ Live countdown timer
- 🖼 Photo gallery (masonry grid + lightbox)
- 💌 Full RSVP form → saves to Supabase → sends confirmation email
- 👑 Password-protected admin dashboard with CSV export
- 📱 Mobile-first, sticky RSVP button
- 🎨 Romantic color palette: Ivory · Gold · Sage

---

## 🚀 Quick Start

### 1. Clone & install

```bash
git clone <your-repo>
cd wedding-website
npm install
```

### 2. Set up Supabase

1. Create a project at [supabase.com](https://supabase.com)
2. Go to **SQL Editor** → paste contents of `supabase-schema.sql` → **Run**
3. Copy your **Project URL** and **anon key** from Settings → API

### 3. Set up Resend (email)

1. Create an account at [resend.com](https://resend.com)
2. Add and verify your domain
3. Create an API key

### 4. Configure environment

```bash
cp .env.local .env.local.example
# Edit .env.local with your real values:
```

```env
NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key

RESEND_API_KEY=re_xxxxxxxxxxxx
RESEND_FROM_EMAIL=noreply@yourweddingdomain.com
COUPLE_EMAIL=you@gmail.com

ADMIN_PASSWORD=choose_a_strong_password
NEXTAUTH_SECRET=random_32_char_string

NEXT_PUBLIC_WEDDING_DATE=2025-06-14T15:00:00
NEXT_PUBLIC_WEDDING_HASHTAG=#YourHashtag2025
NEXT_PUBLIC_SITE_URL=https://yourweddingsite.com
```

### 5. Run locally

```bash
npm run dev
# → http://localhost:3000
# → http://localhost:3000/admin  (admin dashboard)
```

---

## 🎨 Customization

### Couple's names, date, venue
Edit `components/Hero.tsx`, `components/Countdown.tsx`, and `components/EventDetails.tsx`

### Colors
All colors are in `tailwind.config.ts` and `app/globals.css`

### Fonts
Configured in `app/layout.tsx` via `next/font/google`

### Story timeline
Edit the `STORY` array in `components/OurStory.tsx`

### Wedding party
Edit the `PARTY` array in `components/Sections.tsx`

### Photos / Gallery
Replace the placeholder `<div>` elements in `Gallery` with `<Image>` components:
```tsx
import Image from 'next/image'
// Add your photos to /public/images/
<Image src="/images/photo1.jpg" alt="Us" fill className="object-cover" />
```

### Google Maps embed
In `EventDetails.tsx`, replace the `View Map` anchor link with a proper embed:
```tsx
<iframe
  src="https://www.google.com/maps/embed?pb=..."
  className="w-full h-40 border-0"
/>
```

---

## 🌐 Deployment (Vercel)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Add environment variables in Vercel dashboard:
# Settings → Environment Variables → paste all from .env.local
```

Or connect your GitHub repo at [vercel.com/new](https://vercel.com/new) for automatic deployments on push.

### Custom domain
1. Add your domain in Vercel → Settings → Domains
2. Update DNS records at your registrar
3. Update `NEXT_PUBLIC_SITE_URL` in Vercel env vars

---

## 📊 Admin Dashboard

Visit `/admin` and enter your `ADMIN_PASSWORD` to access:

- Guest list with attendance status
- Stats: total invited · attending · declining · total guests
- Filter by attendance
- Add guests manually
- Export full guest list as CSV

---

## 📁 Project Structure

```
wedding-website/
├── app/
│   ├── layout.tsx           # Root layout + fonts
│   ├── page.tsx             # Main page (assembles sections)
│   ├── globals.css          # Global styles
│   ├── admin/
│   │   └── page.tsx         # Password-protected admin panel
│   └── api/
│       ├── rsvp/route.ts    # POST /api/rsvp
│       └── admin/route.ts   # GET/POST /api/admin
├── components/
│   ├── Navbar.tsx
│   ├── Hero.tsx
│   ├── OurStory.tsx
│   ├── EventDetails.tsx
│   ├── Countdown.tsx        # Live countdown
│   ├── RSVPSection.tsx      # Full RSVP form
│   ├── Sections.tsx         # Gallery, WeddingParty, FAQ, Footer, StickyRSVP
│   └── SectionHeader.tsx
├── lib/
│   ├── supabase.ts          # Supabase client + types
│   └── email.ts             # Resend email templates
├── supabase-schema.sql      # Database schema + seed data
├── tailwind.config.ts
└── .env.local               # Environment variables (never commit!)
```

---

## 🎁 Bonus features (extension ideas)

| Feature | How to add |
|---|---|
| QR Code invitations | `npm install react-qr-code` → generate link to `/?invite=NAME` |
| Background music | Add `<audio>` tag in Hero with mute toggle |
| Dark/evening mode | Add Tailwind `dark:` variants + toggle button |
| WhatsApp share | `https://wa.me/?text=Join+us+${encodeURIComponent(url)}` |
| Offline support | Add `next-pwa` for service worker |

---

## 📝 License

Built with love for Sarah & Michael. Free to fork and personalize for your own wedding! 💛

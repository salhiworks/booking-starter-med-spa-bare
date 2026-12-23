# Med Spa & Skin Clinic Booking Website: "Bare" Starter

A finished booking website for a small skin clinic or med spa with one treatment room, whose clients distrust hype, ready to make your own with Claude Code and publish on Hostinger.
It ships as **Verrane Skin Clinic**, a fictional skin clinic in Austin, Texas (America/Chicago, USD, en-US).

A website for people who have stood too close to a mirror. The first screen is one person at two distances: her shoulder from an inch away fills the whole screen, and a tall photograph on the center line shows the same shoulder, and the same small scar, from six feet. The headline grows the same way: "Only you see it" is small, "this close." is as wide as the screen. The page ends across the street, where everyone else sees a person.

- **First screen**: a full-screen macro of real skin, one tall photograph of the same person in the middle, and two words set as wide as the window. The Book block carries the real length and price of the consultation.
- **"I'd like to talk about…"**: one sentence of large words over real skin. Rest on "redness" or "lines" and that skin comes up behind the sentence, with what the conversation covers and a Book block for the right appointment.
- **The price list**: names end at the center line of the page, prices begin there. Every appointment has its price, its length and its own Book link.
- **The first visit**: three short moments around a tall photograph of two hands and a mirror, whose wall runs on into the page.
- **Things nobody here will say to you**: four sales lines in very large type, each with what happens instead.
- **From across the street**: the same woman from far away, then two words and a Book button on a field of your brand color.
- **Online booking**: One booking is one appointment for one client, in one treatment room. A day and time, contact details, an optional note and an emailed 6-digit code; requests wait for the owner to confirm them.
- **The owner dashboard** at `/admin/`: appointments, services and prices, hours and closures, email health, and the website's own text, pictures and brand colour.

**The look.** Deep umber, a cool shell grey instead of beige, the pale highlight of wet skin, and one amber for booking. Bellefair, a thin classical roman, at very large sizes, with Inter Tight for reading. Photographs of unretouched skin in several ages and tones, with pores, lines, freckles, marks and a scar.

Booking runs on [`@profitstudio/booking-engine`](https://www.npmjs.com/package/@profitstudio/booking-engine) **2.0.1** (pinned) with your own Supabase project and Resend for email.

## 1. Try it (no accounts needed)

```bash
npm install
npm run dev:demo   # the full Live Demo: book, then see it at /admin/
npm run dev        # preview mode: the website with sample times, nothing saved
```

In the Live Demo everything stays in your browser. Nothing is sent anywhere.

## 2. Make it yours with Claude Code

Open this folder in a Claude Code session and paste the prompt in [`CUSTOMIZE.md`](CUSTOMIZE.md), filled in with your business. Claude edits a short list of files (name, city, words, colours); the booking system, the dashboard and the layout stay as they are.

Services, prices, lengths, hours and contact details are **not** code: you set them in the dashboard once the booking backend is connected.

**Nothing is invented.** The page shows no before-and-after pictures, promises no result, no healing time and no painless visit, and names no medicine, brand or device. Keep it that way: many places have rules about advertising treatments.

## 3. Connect real bookings

You need a free Supabase project and a Resend account for booking emails.

```bash
cp .env.example .env.local    # your Supabase Project URL + Publishable key (Windows Command Prompt: copy .env.example .env.local)
npx supabase@2 login          # once, in your own terminal
npx booking-engine connect --admin you@example.com
```

`connect` links the project, sets up the database and the booking-email function, and tells you exactly what is left for you to do (your dashboard login and the two email secrets). Full steps: the Profit Studio guide *Build a Premium Booking Website with Claude Code*, Step 3, or `node_modules/@profitstudio/booking-engine/docs/INTEGRATION.md` §11.

Never put a Supabase **Secret** key or your Resend API key in `.env.local`, in a prompt or in Hostinger. The Resend key lives only in Supabase's Edge Function secrets.

**Currency.** Prices show in the business's own currency and locale (USD, en-US here). A new database starts at USD / en-US: set yours in the dashboard → Business before you open bookings.

## 4. Publish on Hostinger

Push this project to a private GitHub repository, then in Hostinger create a **Web App** from it (Websites → Create site → Web App → Import Git Repository):

| Setting | Value |
|---|---|
| Framework | Vite |
| Build command | `npm run build` (never `build:demo`) |
| Output directory | `dist` |
| Node.js | 22 or newer |
| Environment variables | `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY` (public values only) |

`dist/` contains the website and `dist/admin/` the dashboard. Every push to `main` redeploys.

## The sample services

| Service | Length | Buffer after | Price |
|---|---|---|---|
| Skin Consultation | 45 min | 15 min | $75 |
| Laser Consultation | 30 min | 0 min | free |
| Facial Peel Session | 45 min | 15 min | from $160 |
| Microneedling Session | 60 min | 30 min | from $280 |
| LED Light Session | 30 min | 0 min | $65 |
| Follow-up Review | 20 min | 10 min | free |

Hours: Tuesday 10:00–18:00 · Wednesday 10:00–18:00 · Thursday 12:00–20:00 · Friday 10:00–17:00 · Saturday 09:00–14:00. Times every 30 minutes, 24 hours' notice, up to 60 days ahead.

## What is in this folder

| | |
|---|---|
| `src/site.config.ts` | The business name, time zone and preview contact details |
| `src/content/site.ts` | Everything the owner can edit in the dashboard → Website, with its default text and pictures |
| `src/content/words.ts` | The booking window's words (what a booking is called, the steps, the button) and its shape |
| `src/styles/tokens.css` | The design's colours, type and spacing in one file; [`DESIGN.md`](DESIGN.md) explains the system |
| `src/components/` | The website's sections; `src/components/booking/` is the booking flow |
| `src/lib/preset.ts` | The sample services and hours used by preview mode and offered in a new dashboard |
| `admin/` + `src/admin-main.tsx` | The packaged dashboard, mounted at `/admin/` |
| `src/demo/` | The Live Demo's in-browser engine and sample data, used only by `dev:demo` / `build:demo` |
| `supabase/` | The engine's database migrations and email function (managed by `npx booking-engine`; do not edit) |
| `CLAUDE.md`, `BOOKING_ENGINE.md` | Rules Claude Code follows in this project |
| `PHOTOS.md`, `photos.provenance.json`, `provenance/` | Where every picture comes from and what you may do with it |

## Commands

```bash
npm run dev          # preview mode (sample data) until .env.local exists: http://localhost:5411
npm run dev:demo     # the Live Demo (in-browser data, dashboard included)
npm run build        # production build → dist/
npm run build:demo   # the public Live Demo build → dist/ (never deploy this as your site)
npx booking-engine doctor             # checks versions, engine files and keys
npx booking-engine doctor --dist dist # after a build: also scans the output for secrets
```

## Licence

The code is MIT-licensed: see [`LICENSE`](LICENSE) (Copyright (c) 2026 Youssef Es-salhi). The pictures and typefaces keep their own terms, listed in [`ASSETS.md`](ASSETS.md) and [`PHOTOS.md`](PHOTOS.md).

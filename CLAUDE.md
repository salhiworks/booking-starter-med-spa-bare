# Med Spa & Skin Clinic "Bare" Starter: project rules

A one-page booking website, shipped as **Verrane Skin Clinic**, a fictional skin clinic in Austin, Texas (America/Chicago, USD, en-US), for the owner to make their own. Its identity lives in `src/site.config.ts`; `CUSTOMIZE.md` is the prompt that personalizes it. Built around **@profitstudio/booking-engine** **2.0.1** (pinned; lock in `booking-engine.lock.json`). The engine owns booking; this project owns the public design.

Read before changing anything:
- `BOOKING_ENGINE.md`: the engine's rules (engine-owned; `npx booking-engine sync` replaces it).
- `node_modules/@profitstudio/booking-engine/docs/INTEGRATION.md`: the full contract. It wins on technical points.
- `DESIGN.md`: the visual system. `PHOTOS.md`: where the pictures come from and their terms.

## The Live Demo layer: leave it alone

- `src/demo/` is the public Live Demo's in-browser engine and sample data. Only
  `npm run dev:demo` / `npm run build:demo` use it (`vite --mode demo` defines
  `__BOOKING_DEMO__`); in every other build it is compiled out. Never read, edit
  or "fix" it while customizing the website.
- Keep the `__BOOKING_DEMO__ ? … : …` branches as they are: the demo wording
  (no email is sent) must stay true in the demo, and the real wording in production.
- `src/demo/engine/` is vendored from the Niche Pack workspace: edit it there.
- `src/admin-main.tsx` passes `emailDelivery={__BOOKING_DEMO__ ? 'none' : undefined}`:
  only the demo's dashboard says no email is sent. Never set it on a real site.

## Engine boundaries (from BOOKING_ENGINE.md)

- All booking data goes through the ONE instance in `src/lib/engine.ts`. Never import
  `@supabase/supabase-js` for booking data, call `booking_*` RPCs or write SQL for booking tables.
- Never edit `supabase/migrations/*_booking_engine_*.sql`, `supabase/functions/booking-mailer/`,
  `booking-engine.lock.json` or `node_modules`.
- Only the publishable key may reach the website (`VITE_SUPABASE_URL` + `VITE_SUPABASE_PUBLISHABLE_KEY`,
  both or neither). Never a secret/`service_role` key, never an email provider key, in any file or `VITE_` variable.
- Show only the slots `getAvailability()` returns; send `slot.startsAt` back unchanged; show dates and
  times in `business.timezone`. Never compute availability in the browser: the calendar only reshapes
  engine data with the engine's helpers (`monthGrid`, `groupSlotsByPartOfDay`, `isFewLeft`, `nextAvailableDay`…).
- Label slot times with the server's business-local `slot.time` / `confirmation.time` via `formatClockTime`.
- Book in two steps: `requestBooking()` → code step → `verifyBooking()`. "Send a new code" =
  `resendVerificationCode()`; "Choose another time" = await `cancelBookingRequest()`, then reload availability.
- Handle `ok: false` on every call. Show success only after `verifyBooking()` returned `ok: true`
  (pending → "Request received: we'll check the calendar and confirm the time shortly.",
  confirmed → "… is booked."). Preview answers `PREVIEW_MODE`: say so honestly, never a success screen.
- Read the engine's answer strictly (`src/lib/bookingStatus.ts`): say "booked" only when `status === 'confirmed'`
  and "request received" only when it is `'pending'`: never treat "not pending" as booked. `BOOKING_INACTIVE`
  (the code was accepted earlier, but the request was declined, cancelled or not confirmed in time) is never a
  success: show "This request is no longer active. Please choose a new time or contact the business." with the
  reference, go back to the times, and forget the remembered code so no recovery path verifies it again.
- `business.policies.onlineBookingEnabled === false` (or `BOOKING_DISABLED`) → contact details instead of the flow.
- The engine sends every booking email. Never add an email service to the website.
- Prices are formatted by the engine in `business.currency` / `business.locale` (through `src/lib/services.ts`).
  Never hard-code a currency symbol or a locale. A newly connected database starts at USD / en-US.
- Keep the packaged dashboard on `/admin/` (`admin/index.html` → `src/admin-main.tsx`). Never fork or restyle it:
  `src/admin-theme.css` sets only `--pbe-accent` / `--pbe-accent-text` per mode.

## What a booking is here, and what the engine does not do

**One booking is one appointment for one client, in one treatment room.** It is a request until the owner confirms it (`autoConfirm: false` in the preset); the owner may switch to instant confirmation in the dashboard, and every sentence on the page follows the setting.

- The page shows no before-and-after pictures, promises no result, no healing time and no painless visit, and names no medicine, brand or device. Keep it that way: many places have rules about advertising treatments.
- There is no doctor, medical director, qualification or license on the page, because this clinic is invented. A real med spa in the United States usually works under a medical director and has notices it must show. Add yours in the footer or under Visit, and check the rules where you are.
- Prices for treatments say "from", and the booking window says the full price is agreed before anything begins. If you offer anything that needs a prescription, don't put its price or name here: book it as a consultation.
- The concern a visitor chooses only changes the page. It is not saved, not sent and not written in the booking, and the form asks people to leave out anything medical.
- "Things nobody here will say to you" are promises about your own manners. Delete any line you don't keep to.
- The answer about spots sends people to a doctor. Have the page read by the person who is medically responsible for your clinic before you publish it.

Never fake a feature the engine does not have. A new booking feature needs a new engine version, never custom database code or browser-side logic:

- several rooms, or a choice of who you see
- courses or packages of treatments booked together
- memberships, gift cards, deposits or paying online
- consent forms, medical history or photographs of the skin
- checking that somebody has had a consultation before they ask for a treatment (you confirm each request yourself)
- text messages, reminders or rescheduling online
- online payments, deposits, invoices or gift cards
- client accounts, uploads, text messages or automatic reminders beyond the engine's own emails
- recurring bookings and packages

**Personal details.** The form asks for a name, an email, a phone number (optional) and an optional note. Never add a field for sensitive details, card numbers or uploads.

## Where things live

| What | Where |
|---|---|
| Engine instance | `src/lib/engine.ts` |
| Sample services, hours, policies (also the dashboard's starter set) | `src/lib/preset.ts` |
| What the owner can edit | `src/content/site.ts` (sections: Brand, First screen, What we think, Concerns, Treatments, First visit, What nobody says here, Questions, Booking, Visit, Footer, Search engines) |
| The booking window's words, service groups and shape | `src/content/words.ts` |
| Content store, brand colour → CSS variables, its readable tones | `src/lib/content.ts`, `src/lib/accent.ts`, `src/content/palette.ts` |
| Prices, lengths, "Good for:", grouping by name | `src/lib/services.ts` |
| Design tokens (page and booking window) | `src/styles/tokens.css` |
| Page styles / booking styles | `src/styles/base.css`, `site.css` / `booking.css` (it owns `.sheet .rail .parts .part .pick .time .summary .step-title .button .link-button .icon-button .field .notice .done`; the page uses other names) |
| Header: the name, the links parted around the center line, Book, and the phone menu | `src/components/Header.tsx` |
| First screen: skin from an inch away, the same person from six feet, the headline across both | `src/components/Hero.tsx` (`#top`) |
| One paragraph set in the empty glass beside a drop of serum | `src/components/Close.tsx` |
| "I'd like to talk about…": the sentence whose words change the skin behind it | `src/components/Concerns.tsx` (`#concerns`) |
| The price list on the center line | `src/components/Services.tsx` (`#services`) |
| Three moments around the photograph of the mirror | `src/components/FirstVisit.tsx` (`#first`) |
| Four sales lines nobody here uses, and what happens instead | `src/components/Never.tsx` |
| Five questions beside the gauze | `src/components/Questions.tsx` (`#questions`) |
| The same woman from across the street, then the invitation | `src/components/Book.tsx` (`#book`) |
| The treatment room, the address and the whole week's hours | `src/components/Visit.tsx` (`#visit`) |
| One last line, the links again, owner login | `src/components/Footer.tsx` |
| Booking window (a modal `<dialog>` at `#book`; Back, Esc and ✕ close it) | `src/App.tsx`, `src/components/booking/` |
| Pictures and their variants | `public/photos/`, `src/content/photoVariants.ts` |
| Content baked into `index.html` at build | `vite.config.ts` |

## Rules for future changes

- **The business name goes in whole.** Never shorten it, cut it with an ellipsis or make it tiny to fit: up to 40 characters have their own setting. `src/lib/nameFit.ts` marks a longer name on `<html data-name="medium|long">`, and the end of `src/styles/site.css` sets it, header and footer. If you change the header, look at it with a long name at 320, 390, 768 and 1280 px.
- **Content fields:** render values as text (never `dangerouslySetInnerHTML`), images from the resolved `src`/`alt`. Never rename or reuse a field id on a live site: add a new id. `src/content/site.ts` is also imported by `vite.config.ts` (Node): keep it free of local imports.
- **Services, prices, lengths, hours, address, phone and email are not content:** they come from the engine. Never hard-code one in copy or a component, nor a currency symbol or locale.
- **Every Book button** calls `startBooking()` (App): it opens the window, or, while online booking is off, unconfigured or failing, leads to the `#book` section and its contact details.
- **Pictures:** the bundled ones are AI-made illustrations (`PHOTOS.md`). The footer says so for as long as one of them is still shown (`src/components/parts/Disclosure.tsx`): keep that line. Never present one as the real business, its people or its work.
- **Style:** plain CSS with the tokens; no UI kit. 44 px tap targets, visible focus, the `prefers-reduced-motion` path, every text and background pair at 4.5:1. The brand colour is owner-editable: use `--accent` with `--on-accent`, and `--accent-ink` / `--accent-light` for small text.
- Never put `rotate`, `translate` or `scale` in the same CSS rule as `transform`: the minifier drops the first.
- The public site stays one page (sections + booking window); no client-side path routes.

### This design

- The page moves away from the skin: an inch, then arm's length, then a room, then the street. Keep that order if you add a section.
- The words between asterisks in the headline are sized from their number of letters (`src/lib/lettering.ts`), so they always fill the screen. Two short words look best.
- The center line is the only grid: the tall photograph, the gap between the header links, the end of the names and the start of the prices, the answers, the invitation.
- Umber lettering goes on the site's own photographs of pale skin and light lettering on dark skin. A picture you upload always gets a soft shade and light lettering.
- Never retouch the skin. Pores, lines, marks and hair are the point, and nobody is shown before and after.
- The brand color is only for booking. No beige, no gold lines, no leaves, no icons, no rounded cards, no shadows.

## Commands

```bash
npm run dev          # preview mode (sample data) until .env.local exists: http://localhost:5411
npm run dev:demo     # the Live Demo (in-browser data, dashboard included)
npm run build        # production build → dist/
npm run build:demo   # the public Live Demo build → dist/ (never deploy this as your site)
npx booking-engine doctor             # checks versions, engine files and keys
npx booking-engine doctor --dist dist # after a build: also scans the output for secrets
npm run lint
```

Connecting a backend (Supabase, email) follows INTEGRATION.md §11, only with the owner's go-ahead.

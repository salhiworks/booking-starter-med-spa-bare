# Make this starter yours: the Claude Code prompt

Fill in the lines at the top, then paste the whole prompt into a Claude Code session opened in this folder. It changes identity and words only, so it finishes in one short session.

```text
Customize this med spa & skin clinic website starter for my business.

Business name: <YOUR BUSINESS NAME>
City and area: <CITY, AREA, COUNTRY>
Time zone (IANA): <e.g. America/Chicago>
Spelling and currency: <e.g. en-US, USD>
What kind of clinic it is, in a few words: <e.g. a one-room skin clinic above a pharmacy>
What people say when they sit down, in their words: <e.g. a scar, dark marks, the lines by my eyes, something I can't name>
What you look at for each of those, never what a treatment will do: <e.g. redness: when it comes, what sets it off, what you already put on it>
Sales lines you never use, and what you do instead: <e.g. "Only until Sunday." The prices are the ones on this page.>
Your medical lead and the license lines you must show: <e.g. Medical director: name, license number, state>

Follow CLAUDE.md (already loaded in this session, no need to open it again).
Open and change only these files; don't explore the rest of the project:
1. src/site.config.ts: name, timezone, and fictional previewContact details in my city.
2. index.html and admin/index.html: the business name, city and description in <title>,
   the meta description and the og tags.
3. src/content/site.ts: rewrite every DEFAULT text for my business, in my spelling:
   - Brand: name
   - First screen: headline, introduction, main button, service the main button books, words on that photo
   - What we think: paragraph
   - Concerns: beginning of the sentence, concerns
   - Treatments: heading, text
   - First visit: heading, moments
   - What nobody says here: heading, lines
   - Questions: heading, questions
   - Booking: words across the photo, heading, text
   - Visit: heading, finding us
   - Footer: line
   - Search engines: page title and description
   Keep field ids, types, limits and pictures.
   Keep the copy as SHORT as the sample: a sentence where the sample has one.
4. src/content/words.ts: only the words that name a booking or a place, if mine differ.
5. Only if the brand colour clearly doesn't fit my business: the default of brand.accent in
   src/content/site.ts and both colours in src/admin-theme.css (text on each at 4.5:1 or more).

Keep the honesty rules:
- The page shows no before-and-after pictures, promises no result, no healing time and no painless visit, and names no medicine, brand or device. Keep it that way: many places have rules about advertising treatments.
- There is no doctor, medical director, qualification or license on the page, because this clinic is invented. A real med spa in the United States usually works under a medical director and has notices it must show. Add yours in the dashboard (Website, Visit, “Medical lead and required notices”): they appear under the address. Check the rules where you are.
- Prices for treatments say "from", and the booking window says the full price is agreed before anything begins. If you offer anything that needs a prescription, don't put its price or name here: book it as a consultation.
- The concern a visitor chooses only changes the page. It is not saved, not sent and not written in the booking, and the form asks people to leave out anything medical.
- "Things nobody here will say to you" are promises about your own manners. Delete any line you don't keep to.
- The answer about spots sends people to a doctor. Have the page read by the person who is medically responsible for your clinic before you publish it.
- No prices, lengths or opening hours written into the copy: those are set in the dashboard.

Do not change the layout, the booking flow, src/lib/, src/demo/, supabase/,
booking-engine.lock.json or package.json. Do not invent services, prices, hours, qualifications,
awards or reviews I haven't told you about. When done, run npm run build and fix any error, then
show me the result with npm run dev.
```

## After the prompt

- **Currency and locale:** dashboard → Business. A new database starts at USD / en-US.
- **Services:** dashboard → Services. The price list and the booking window group appointments by the words in their names: anything with "consult" goes under "Start here", peel, needling, light, laser, session or facial under "Once we've met", follow-up, review or check under "Afterwards". Anything else is listed last under "Also". The first screen and each concern name one service in the Website tab. If you rename a service, change it there too; if a name no longer matches, that Book block is left out.
  - End a description with `Good for: …` to show who a service suits on its own line. Describe a situation, never a promised result.
  - A price of 0 is shown as *Free*; "Starting price" shows "from …"; an empty price shows "Ask us".
- **Headings:** wrap a word or two in *asterisks* to emphasise them.
- **Brand colour:** Website → Brand. The page works out readable tones of it by itself.
- **Pictures:** Website → each section. Replace the AI-made sample pictures with your own photographs before you open (see `PHOTOS.md`). The footer's note disappears once none of them is left.
- Take the two first-screen photographs of the same person on the same day: one very close, one from six feet with the shoulder low in the picture. Without that pair, use one person for both all the same.
- Keep the big words in the headline to two short words.
- Add your medical director and license lines, then have the whole page read by the person who is medically responsible.
- If you change a service's name, change it in the concerns and on the first screen too (Website tab).
- **Online booking:** dashboard → Email & online booking, once email sending works (see `BOOKING_ENGINE.md`). Requests wait for you to confirm them (Bookings → Confirm or Decline); switch on instant confirmation in Booking policies if you prefer.

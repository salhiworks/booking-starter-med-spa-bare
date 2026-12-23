import type { Preset } from '@profitstudio/booking-engine';

/**
 * Verrane's preset (INTEGRATION.md §5): the sample services, hours and policies preview mode shows, and the
 * starter set the dashboard offers an owner who has no services yet. Prices are in cents.
 *
 * WHAT A BOOKING IS HERE: one appointment for one client, in one treatment room. Its length is the time in the
 * room; the buffer after it is for notes and for cleaning the room.
 * WHAT A PRICE IS HERE: the price of that appointment, paid at the clinic. Never online, no packages, no deposits.
 * Descriptions say what an appointment COVERS. They never promise a result, never name a medicine or a brand,
 * and never ask for anything medical. Requests are confirmed by the clinic, so a treatment booked by somebody
 * the clinic hasn't met can be answered with a consultation instead.
 */
export const sitePreset = {
  id: 'med-spa',
  label: 'Med Spa & Skin Clinic',
  terminology: { customer: 'client', customers: 'clients', booking: 'appointment', bookings: 'appointments' },
  previewBusiness: {
    name: 'Sample Skin Clinic',
    currency: 'USD',
    locale: 'en-US',
    contact: { email: 'hello@example.com', phone: '(512) 555-0136', address: '100 Example Street' },
  },
  policies: {
    slotIntervalMinutes: 30,
    minNoticeMinutes: 1440,
    maxAdvanceDays: 60,
    autoConfirm: false,
    requirePhone: false,
    pendingHoldMinutes: 1440,
    verificationWindowMinutes: 15,
  },
  // One late evening for people who work, and a Saturday morning.
  workingHours: [
    { weekday: 2, start: '10:00', end: '18:00' },
    { weekday: 3, start: '10:00', end: '18:00' },
    { weekday: 4, start: '12:00', end: '20:00' },
    { weekday: 5, start: '10:00', end: '17:00' },
    { weekday: 6, start: '09:00', end: '14:00' },
  ],
  services: [
    {
      name: 'Skin Consultation',
      description: 'We talk, look closely under a lamp, and you leave with a written list of what we would do and what we would leave alone. Good for: anyone we haven’t met',
      durationMinutes: 45,
      bufferAfterMinutes: 15,
      priceCents: 7500,
      priceFrom: false,
    },
    {
      name: 'Laser Consultation',
      description: 'We check whether laser would suit your hair and skin color, and say so if it wouldn’t. Good for: finding out before deciding',
      durationMinutes: 30,
      bufferAfterMinutes: 0,
      priceCents: 0,
      priceFrom: false,
    },
    {
      name: 'Facial Peel Session',
      description: 'A peel chosen at your consultation, put on, timed and taken off, with the days after explained on paper. Good for: clients who have had a consultation',
      durationMinutes: 45,
      bufferAfterMinutes: 15,
      priceCents: 16000,
      priceFrom: true,
    },
    {
      name: 'Microneedling Session',
      description: 'One area at a time, slowly, and you can ask us to stop whenever you like. We agree on where at your consultation. Good for: clients who have had a consultation',
      durationMinutes: 60,
      bufferAfterMinutes: 30,
      priceCents: 28000,
      priceFrom: true,
    },
    {
      name: 'LED Light Session',
      description: 'You lie down under a panel of colored light with your eyes covered. Nothing touches your skin. Good for: lying still for a while',
      durationMinutes: 30,
      bufferAfterMinutes: 0,
      priceCents: 6500,
      priceFrom: false,
    },
    {
      name: 'Follow-up Review',
      description: 'We look at how your skin settled, answer what came up at home, and decide together whether to do anything else. Good for: some weeks after a treatment',
      durationMinutes: 20,
      bufferAfterMinutes: 10,
      priceCents: 0,
      priceFrom: false,
    },
  ],
} satisfies Preset;

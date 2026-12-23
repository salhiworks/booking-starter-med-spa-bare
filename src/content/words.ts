/**
 * The words the shared booking flow uses, in THIS business's own vocabulary.
 * The flow's logic lives in src/components/booking/ and never names a trade; everything it says about
 * the business comes from here. Plain statements only: nothing here may promise what the engine does
 * not do (no payments online, no reminders, no staff or room choice, no classes), and nothing asks for
 * anything medical.
 */
export const WORDS = {
  /** Where it happens, with its article: "the studio", "the workshop", "the office". */
  place: 'the clinic',
  /** Who does it, with its article: "the stylist", "the coach". */
  provider: 'the clinic',
  /** Who a visitor calls or emails: usually the same as `place`. */
  contact: 'the clinic',
  /** Finishes "Times shown in Pacific Time, …". */
  zone: 'the clinic’s local time',
  /** One booking, singular and plural, and with its article. */
  booking: 'appointment',
  bookings: 'appointments',
  aBooking: 'an appointment',

  /** The four steps of the booking sheet: short label (step list) and title (step heading). */
  steps: {
    service: { label: 'Appointment', title: 'Choose your appointment' },
    time: { label: 'Day and time', title: 'Pick a day and a time' },
    details: { label: 'Your details', title: 'How do we reach you?' },
  },

  /** The booking summary. */
  lengthLabel: 'In the room',
  priceLabel: 'Price',
  /** Said under a price that is not free. */
  payNote: 'Paid at the clinic, not online',
  /** Said under a starting price ("from …"). */
  fromNote: 'A starting price. You agree the full one with us before anything begins',
  freeNote: 'Nothing to pay',
  /** Shown when the owner leaves a price empty. */
  askPrice: 'Ask us',

  /** Hints in the details form. Never invite sensitive data (health, card, ID numbers). */
  nameHint: '',
  phoneHint: 'Only if we need to reach you about this appointment.',
  notesLabel: 'Anything about the visit itself',
  notesHint: 'For example: you’re bringing someone, or you need the door held. Please leave out anything medical. We talk about skin in the room.',

  /** Buttons. */
  confirmButton: 'Confirm my appointment',
  requestButton: 'Send my request',
  againButton: 'Book another appointment',

  /** After a request (autoConfirm off): who confirms it. */
  requestReview: 'while the clinic reads your request',
  /** In the demo dashboard: "confirm it there as …". */
  demoRole: 'the clinic',
} as const;

/**
 * What to know or bring, shown once the booking is made, by the service's name. Practical only: never a
 * promised result, never a request for medical details. Return '' for nothing.
 */
export function afterBooking(serviceName: string, pending: boolean): string {
  if (pending) return 'Until we write back, this is a request, not a confirmed time.';
  if (/consult/i.test(serviceName)) return 'Bring the bottles you use now, or a photo of their labels. A bare face helps, if that’s easy.';
  return 'If anything about your skin has changed since we last met, call the clinic before you come.';
}

/**
 * How services are grouped on the page and in the booking sheet: read from each service's NAME, first match
 * wins, in this order. An owner who renames services sees them move; anything unmatched is listed last.
 * One group (or an empty list) shows no group titles.
 */
export const GROUPS: readonly { id: string; label: string; test: RegExp }[] = [
  { id: 'first', label: 'Start here', test: /consult/i },
  { id: 'after', label: 'Once we’ve met', test: /peel|needling|light|laser|session|facial/i },
  { id: 'later', label: 'Afterwards', test: /follow|review|check/i },
];
export const OTHER_GROUP = 'Also';

/** From 900 px the booking takes the whole screen; services are a numbered ledger. */
export const SHEET: { layout: 'side' | 'full' | 'card' | 'split'; picker: 'rows' | 'cards' | 'ledger' } = {
  layout: 'full',
  picker: 'ledger',
};

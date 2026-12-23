/** The page's sections, in order: the header, the phone menu and the footer all read this list. */
export const NAV: readonly { href: string; label: string; header?: false }[] = [
  { href: '#concerns', label: 'Concerns' },
  { href: '#services', label: 'Treatments' },
  { href: '#first', label: 'First visit' },
  { href: '#questions', label: 'Questions' },
  { href: '#visit', label: 'Visit' },
];

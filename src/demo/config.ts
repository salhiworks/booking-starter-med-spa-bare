import type { DemoConfig } from './engine';
import { SITE } from '../site.config';
import { sitePreset } from '../lib/preset';

/**
 * The public Live Demo's sample business (`npm run dev:demo` / `npm run build:demo`).
 * Only demo builds read this file. Customizing the real website? Leave src/demo/ alone.
 * Sample notes are ordinary scheduling notes: never health, money or other sensitive details.
 */
export const demoConfig: DemoConfig = {
  id: 'med-spa-bare',
  preset: sitePreset,
  business: {
    name: SITE.name,
    timezone: SITE.timezone,
    email: SITE.previewContact.email,
    phone: SITE.previewContact.phone,
    address: SITE.previewContact.address,
  },
  ownerEmail: 'owner@verrane.example',
  referencePrefix: 'VS',
  sampleNotes: [
    'My daughter is driving me, she’ll wait in the car.',
    'I’m coming from work, so I may be five minutes late.',
    'The step at the door is hard for me. Could someone hold it open?',
  ],
  // The site caches published content under this key (createSiteContentStore's default).
  resetKeys: ['pbe-site-content'],
  customers: [
    { name: 'Rosalind Tate', email: 'rosalind@example.com', phone: '(512) 555-0101' },
    { name: 'Marcus Oyelaran', email: 'marcus@example.com', phone: '(512) 555-0102' },
    { name: 'Hannah Brzezinski', email: 'hannah@example.com', phone: '(512) 555-0103' },
    { name: 'Deepa Nair', email: 'deepa@example.com', phone: '(512) 555-0104' },
    { name: 'Luis Arredondo', email: 'luis@example.com', phone: '(512) 555-0105' },
    { name: 'Joanne Whitlock', email: 'joanne@example.com', phone: '(512) 555-0106' },
    { name: 'Kenji Morita', email: 'kenji@example.com', phone: '(512) 555-0107' },
    { name: 'Thea Lindgren', email: 'thea@example.com', phone: '(512) 555-0108' },
    { name: 'Carla Benavides', email: 'carla@example.com', phone: '(512) 555-0109' },
    { name: 'Priscilla Dunn', email: 'priscilla@example.com', phone: '(512) 555-0110' },
  ],
};

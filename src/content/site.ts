import { defineSiteContent } from '@profitstudio/booking-engine';

/**
 * What the owner may change in the dashboard (Website). The defaults are the website's own copy and pictures:
 * until the owner publishes, the page shows exactly these. Services, prices, lengths, hours, the address, phone
 * and email are NOT here: they come from the engine.
 *
 * Never rename or reuse a field id once the site is live: the owner's text is stored under it. Add a new id.
 * This file is also imported by vite.config.ts (Node), so it imports nothing local. Default picture `src` values
 * are keys of src/content/photoVariants.ts. A list item cannot have a default picture (the engine refuses it), so
 * the pictures behind the concerns are fields of their own.
 */
const EMPHASIS = 'Wrap a word or two in *asterisks* to emphasise them.';
const SERVICE = 'A service’s name, or its first words, exactly as on the Services page.';
const macro = (n: string, label: string, src: string, alt: string) =>
  ({
    type: 'image',
    id: `concerns.photo${n}`,
    label: `Photo behind “${label}”`,
    help: 'A wide close-up of real skin, unretouched, with permission. Quiet in the lower half.',
    default: { src, alt, width: 1300, height: 731 },
    aspectRatio: 1.78,
  }) as const;

export const siteContent = defineSiteContent({
  sections: [
    {
      id: 'brand',
      label: 'Brand',
      description: 'Your name or logo and your color.',
      fields: [
        { type: 'text', id: 'brand.wordmark', label: 'Name', help: 'Shown in the header.', default: 'Verrane', maxLength: 28, required: true },
        { type: 'image', id: 'brand.logo', label: 'Logo', help: 'Optional. Replaces the name in the header.', default: null, aspectRatio: 4 },
        { type: 'color', id: 'brand.accent', label: 'Brand color', help: 'The Book buttons. Text on it is chosen for you. A deep, warm color works best on skin.', default: '#a9661f' },
      ],
    },
    {
      id: 'hero',
      label: 'First screen',
      description: 'Skin from very close, the same person from further away in the middle, and the headline across both.',
      fields: [
        {
          type: 'text',
          id: 'hero.title',
          label: 'Headline',
          help: 'The words between *asterisks* are set as wide as the screen: two short words work best.',
          default: 'Only you see it *this close.*',
          maxLength: 48,
          required: true,
        },
        {
          type: 'longText',
          id: 'hero.intro',
          label: 'Introduction',
          default: 'A skin clinic in Austin. Show us the thing you lean into the mirror for. We’ll say what we would do, and what we’d leave alone.',
          maxLength: 190,
        },
        { type: 'text', id: 'hero.cta', label: 'Main button', help: 'Keep the word “Book”.', default: 'Book a consultation', maxLength: 26, required: true },
        { type: 'text', id: 'hero.service', label: 'Service the main button books', help: SERVICE, default: 'Skin Consultation', maxLength: 60 },
        {
          type: 'image',
          id: 'hero.near',
          label: 'Photo from very close',
          help: 'A wide macro of skin, dark enough for white lettering. It fills the whole screen.',
          default: { src: '/photos/near-1400.webp', alt: '', width: 1400, height: 788 },
          aspectRatio: 1.78,
        },
        {
          type: 'image',
          id: 'hero.far',
          label: 'Photo from further away',
          help: 'A tall photo of the same person from about six feet. Shoulder low in the picture, no eyes in the frame.',
          default: {
            src: '/photos/far-760.webp',
            alt: 'The neck and shoulder of a woman in her fifties with deep brown skin and cropped silver hair, with a small old scar on the shoulder',
            width: 760,
            height: 1344,
          },
          aspectRatio: 0.565,
        },
        { type: 'text', id: 'hero.farNote', label: 'Words on that photo', default: 'The same shoulder, six feet away.', maxLength: 70 },
      ],
    },
    {
      id: 'close',
      label: 'What we think',
      description: 'One paragraph, set inside the photograph of a drop of serum.',
      fields: [
        {
          type: 'longText',
          id: 'close.text',
          label: 'Paragraph',
          default: 'We like skin. Lined, freckled, scarred, grown-up skin. Some of it needs looking after and a lot of it needs leaving alone, and the first appointment is for working out which is which.',
          maxLength: 260,
          required: true,
        },
        {
          type: 'image',
          id: 'close.photo',
          label: 'Photo',
          help: 'A wide photo with the subject on the left and plain pale space on the right for the words.',
          default: { src: '/photos/serum-1400.webp', alt: 'A bead of clear amber serum on thick pale glass', width: 1400, height: 788 },
          aspectRatio: 1.78,
        },
      ],
    },
    {
      id: 'concerns',
      label: 'Concerns',
      description: 'The words visitors can press. Each one changes the photograph and says what the conversation covers.',
      fields: [
        { type: 'text', id: 'concerns.title', label: 'Beginning of the sentence', default: 'I’d like to talk about', maxLength: 50, required: true },
        {
          type: 'list',
          id: 'concerns.items',
          label: 'Concerns',
          help: 'Up to seven, in the order of the photos below. Say what you look at, never what a treatment will do.',
          itemLabel: 'Concern',
          maxItems: 7,
          fields: [
            { type: 'text', id: 'word', label: 'Words in the sentence', help: 'Small letters, one to three words.', default: '', maxLength: 28, required: true },
            { type: 'longText', id: 'text', label: 'What the conversation covers', default: '', maxLength: 260, required: true },
            { type: 'text', id: 'service', label: 'Service it books', help: SERVICE, default: '', maxLength: 60 },
          ],
          default: [
            {
              word: 'a scar',
              text: 'How old it is, how it feels when the weather changes, and whether it bothers you or only other people. Some scars we would leave exactly as they are.',
              service: 'Skin Consultation',
            },
            {
              word: 'redness',
              text: 'When it comes, what sets it off, and everything you already put on it. Bring the bottles. Sometimes the first suggestion is fewer of them.',
              service: 'Skin Consultation',
            },
            {
              word: 'dark marks',
              text: 'What was there before the mark, how long it has stayed, and how much sun it gets. How deep your skin tone is changes what we would suggest, so we start there.',
              service: 'Skin Consultation',
            },
            {
              word: 'lines',
              text: 'How your face moves, and how much Texas sun it has had. Most lines are a face being used, and we’ll say so when they are.',
              service: 'Skin Consultation',
            },
            {
              word: 'texture',
              text: 'We look with a lamp from the side, the way the light falls here. Then you hear what a peel does to skin, what microneedling does, and what the days after look like.',
              service: 'Skin Consultation',
            },
            {
              word: 'hair',
              text: 'Laser depends on the color of the hair and the color of the skin under it. This appointment only finds out whether it would suit yours.',
              service: 'Laser Consultation',
            },
            {
              word: 'something I can’t name',
              text: 'Then point at it. That is plenty to start with.',
              service: 'Skin Consultation',
            },
          ],
        },
        macro('1', 'a scar', '/photos/scar-1300.webp', 'Close-up of an old healed scar on a tan forearm'),
        macro('2', 'redness', '/photos/redness-1300.webp', 'Close-up of a fair, flushed, freckled cheek'),
        macro('3', 'dark marks', '/photos/marks-1300.webp', 'Close-up of warm brown skin with a few darker marks'),
        macro('4', 'lines', '/photos/lines-1300.webp', 'Close-up of laughter lines beside a closed eye'),
        macro('5', 'texture', '/photos/texture-1300.webp', 'Close-up of a cheek with open pores and grey stubble in low side light'),
        macro('6', 'hair', '/photos/hair-1300.webp', 'Close-up of fine dark hairs on a forearm'),
        macro('7', 'something I can’t name', '/photos/blur-1300.webp', 'Freckled skin, out of focus'),
      ],
    },
    {
      id: 'services',
      label: 'Treatments',
      description: 'The heading above your price list. The services themselves are on the Services page of the dashboard.',
      fields: [
        { type: 'text', id: 'services.title', label: 'Heading', help: EMPHASIS, default: 'Treatments and what they cost', maxLength: 60, required: true },
        {
          type: 'longText',
          id: 'services.intro',
          label: 'Text',
          default: 'We treat skin we have already met, so everything begins with a consultation. You pay at the clinic, never here.',
          maxLength: 180,
        },
      ],
    },
    {
      id: 'first',
      label: 'First visit',
      description: 'Three things that happen, around one tall photo.',
      fields: [
        { type: 'text', id: 'first.title', label: 'Heading', help: EMPHASIS, default: 'The first visit is mostly talking', maxLength: 60, required: true },
        {
          type: 'image',
          id: 'first.photo',
          label: 'Photo',
          help: 'A tall photo in front of a plain pale wall. The wall runs on into the page.',
          default: { src: '/photos/mirror-900.webp', alt: 'Two hands holding up a small round mirror that shows only daylight', width: 900, height: 1350 },
          aspectRatio: 0.667,
        },
        {
          type: 'list',
          id: 'first.moments',
          label: 'Moments',
          help: 'Three, in order.',
          itemLabel: 'Moment',
          maxItems: 3,
          fields: [
            { type: 'text', id: 'title', label: 'Title', default: '', maxLength: 30, required: true },
            { type: 'longText', id: 'text', label: 'Text', default: '', maxLength: 200, required: true },
          ],
          default: [
            { title: 'You talk', text: 'What bothers you, what you have already tried, and what you would never want done.' },
            { title: 'We look', text: 'Under a good lamp, with clean hands, and with a mirror in yours so you can see what we see.' },
            { title: 'You go home', text: 'With what we would do, what we would leave, the cost of each and how your skin may look on the days after. Then you think.' },
          ],
        },
      ],
    },
    {
      id: 'never',
      label: 'What nobody says here',
      fields: [
        { type: 'text', id: 'never.title', label: 'Heading', help: EMPHASIS, default: 'Things nobody here will say to you', maxLength: 60, required: true },
        {
          type: 'list',
          id: 'never.lines',
          label: 'Lines',
          help: 'A sales line you never use, and what happens instead. Only write what you really keep to.',
          itemLabel: 'Line',
          maxItems: 5,
          fields: [
            { type: 'text', id: 'line', label: 'The line', default: '', maxLength: 48, required: true },
            { type: 'text', id: 'instead', label: 'Instead', default: '', maxLength: 130, required: true },
          ],
          default: [
            { line: 'While you’re here…', instead: 'Nothing gets added on the day. If you want something else, sleep on it and book it.' },
            { line: 'Only until Sunday.', instead: 'The prices are the ones on this page, on Sunday and on Monday.' },
            { line: 'Have you thought about your forehead?', instead: 'We talk about what you came in with. We don’t go looking for more.' },
            { line: 'You won’t feel a thing.', instead: 'You might. You’ll hear what it feels like first, and we stop when you say stop.' },
          ],
        },
      ],
    },
    {
      id: 'questions',
      label: 'Questions',
      fields: [
        { type: 'text', id: 'questions.title', label: 'Heading', help: EMPHASIS, default: 'Asked before booking', maxLength: 50, required: true },
        {
          type: 'image',
          id: 'questions.photo',
          label: 'Photo',
          default: { src: '/photos/gauze-800.webp', alt: 'Folded squares of white cotton gauze on a steel tray', width: 800, height: 1067 },
          aspectRatio: 0.75,
        },
        {
          type: 'list',
          id: 'questions.items',
          label: 'Questions',
          itemLabel: 'Question',
          maxItems: 8,
          fields: [
            { type: 'text', id: 'question', label: 'Question', default: '', maxLength: 80, required: true },
            { type: 'longText', id: 'answer', label: 'Answer', default: '', maxLength: 360, required: true },
          ],
          default: [
            {
              question: 'Can I book a treatment straight away?',
              answer: 'You can ask for one, and if we have already looked at your skin together, that’s all it takes. If we haven’t met, we’ll write back and offer you a consultation first.',
            },
            {
              question: 'Where are your before-and-after pictures?',
              answer: 'We don’t show any. They tell you about somebody else’s skin and somebody else’s lighting. We would rather talk about yours.',
            },
            {
              question: 'Can you tell me what this spot is?',
              answer: 'That’s a question for a doctor. If a spot is new, changing, sore or bleeding, see a doctor or a dermatologist before you see us.',
            },
            {
              question: 'What should I bring?',
              answer: 'The bottles you use now, or a photo of their labels. Come with a bare face if that’s easy. If it isn’t, there’s a basin and a clean towel.',
            },
            {
              question: 'What if I change my mind?',
              answer: 'Call or write to us and we’ll give the time to somebody else. You don’t have to say why.',
            },
          ],
        },
      ],
    },
    {
      id: 'book',
      label: 'Booking',
      description: 'The last invitation and the title of the booking window.',
      fields: [
        { type: 'text', id: 'book.echo', label: 'Words across the photo', help: 'The words between *asterisks* are set very large.', default: 'Everyone else sees *you.*', maxLength: 48 },
        {
          type: 'image',
          id: 'book.photo',
          label: 'Photo',
          help: 'The same person from far away, dressed, in the middle of a wide picture, seen from behind.',
          default: { src: '/photos/street-1400.webp', alt: 'A woman with cropped silver hair, seen from behind, walking down a quiet sidewalk under live oaks', width: 1400, height: 788 },
          aspectRatio: 1.78,
        },
        { type: 'text', id: 'book.title', label: 'Heading', help: 'Also the title of the booking window.', default: 'Show us', maxLength: 40, required: true },
        { type: 'longText', id: 'book.intro', label: 'Text', default: 'Pick a time for a consultation. We read every request ourselves and write back to confirm it.', maxLength: 160 },
      ],
    },
    {
      id: 'visit',
      label: 'Visit',
      description: 'Finding you. The address and hours come from the Business and Hours pages.',
      fields: [
        { type: 'text', id: 'visit.title', label: 'Heading', help: EMPHASIS, default: 'One room on Baylor Street', maxLength: 50, required: true },
        {
          type: 'longText',
          id: 'visit.note',
          label: 'Finding us',
          default: 'Ring the lower bell. There is one treatment room and no waiting room, so please come on time rather than early.',
          maxLength: 240,
        },
        {
          type: 'longText',
          id: 'visit.notices',
          label: 'Medical lead and required notices',
          help: 'For example your medical director, license numbers and the notices your state asks for. Shown under the address only when filled in.',
          default: '',
          maxLength: 600,
        },
        {
          type: 'image',
          id: 'visit.photo',
          label: 'Photo',
          default: { src: '/photos/room-1400.webp', alt: 'The treatment room: a couch with white linen, a magnifying lamp, a steel trolley and a tall window', width: 1400, height: 933 },
          aspectRatio: 1.5,
        },
      ],
    },
    {
      id: 'footer',
      label: 'Footer',
      fields: [{ type: 'text', id: 'footer.tagline', label: 'Line', default: 'Step back from the mirror a little.', maxLength: 60 }],
    },
    {
      id: 'seo',
      label: 'Search engines',
      description: 'How the site appears in search results.',
      fields: [
        { type: 'text', id: 'seo.title', label: 'Page title', default: 'Verrane Skin Clinic · Skin clinic and med spa in Austin, Texas', maxLength: 70, required: true },
        {
          type: 'longText',
          id: 'seo.description',
          label: 'Description',
          default: 'A one-room skin clinic on Baylor Street in Austin. Everything starts with a consultation. See what each treatment costs and ask for a time online.',
          maxLength: 170,
          required: true,
        },
      ],
    },
  ],
});

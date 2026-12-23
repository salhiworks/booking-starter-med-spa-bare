import { Fragment, useEffect, useRef, useState } from 'react';
import type { Business, Service } from '@profitstudio/booking-engine';
import type { StartBooking } from '../App';
import { PHOTO_VARIANTS } from '../content/photoVariants';
import type { SiteValues } from '../lib/content';
import { bookLink } from '../lib/bookLink';
import type { Resource } from '../lib/resource';
import { durationLabel, durationSpoken, priceLabel, serviceFor } from '../lib/services';
import { Photo } from './Photo';

interface ConcernsProps {
  values: SiteValues;
  services: Resource<Service[]>;
  business: Business | null;
  onBook: StartBooking;
}

const PHOTO_IDS = ['concerns.photo1', 'concerns.photo2', 'concerns.photo3', 'concerns.photo4', 'concerns.photo5', 'concerns.photo6', 'concerns.photo7'] as const;

/** The site's own pictures of pale skin carry umber letters; dark skin, and any picture an owner uploads, carries light ones. */
const PALE = /\/(redness|lines|hair|blur)-/;

/**
 * "I'd like to talk about a scar, redness, dark marks…": one sentence of buttons over real skin. Pointing at a word
 * (or reaching it with the keyboard, or pressing it) brings its skin up behind the sentence, says what that conversation
 * covers and books the right appointment. Resting on a word counts, passing over it on the way to Book doesn't.
 * The choice is never sent with the booking.
 */
export function Concerns({ values, services, business, onBook }: ConcernsProps) {
  const items = values['concerns.items'];
  const [chosen, setChosen] = useState(0);
  const [near, setNear] = useState(false);
  const root = useRef<HTMLElement>(null);
  const resting = useRef(0);
  useEffect(() => () => window.clearTimeout(resting.current), []);

  // The other pictures are only fetched once the sentence is close to the screen.
  useEffect(() => {
    const el = root.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setNear(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNear(true);
          io.disconnect();
        }
      },
      { rootMargin: '300px 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  if (!items.length) return null;
  const shown = Math.min(chosen, items.length - 1);
  const picked = items[shown];
  const choose = (i: number, after = 0) => {
    window.clearTimeout(resting.current);
    if (after) resting.current = window.setTimeout(() => setChosen(i), after);
    else setChosen(i);
  };
  const service = services.status === 'ready' ? serviceFor(services.data, picked.service) : null;
  const photos = items.map((_, i) => (PHOTO_IDS[i] ? values[PHOTO_IDS[i]] : null));
  const behind = photos[shown];
  const pale = Boolean(behind && PHOTO_VARIANTS[behind.src] && PALE.test(behind.src));
  return (
    <section ref={root} id="concerns" className={`talk${pale ? ' talk--pale' : ''}`} aria-labelledby="concerns-title">
      <div className="talk__skin" aria-hidden="true">
        {photos.map((photo, i) => {
          if (!photo || !(near || i === shown)) return null;
          const own = PHOTO_VARIANTS[photo.src];
          return (
            <div key={PHOTO_IDS[i]} className={`talk__layer${i === shown ? ' is-shown' : ''}${own && PALE.test(photo.src) ? ' talk__layer--pale' : ''}`}>
              <Photo image={{ ...photo, alt: '' }} sizes="(max-width: 767px) 260vw, 104vw" />
            </div>
          );
        })}
      </div>
      <div className="talk__sentence">
        <h2 id="concerns-title">{values['concerns.title']}</h2>{' '}
        {items.map((item, i) => (
          <Fragment key={item.word}>
            {i > 0 && i === items.length - 1 && 'or '}
            <span className="talk__word">
              <button
                type="button"
                aria-pressed={i === shown}
                aria-controls="talk-panel"
                className={i === shown ? 'is-shown' : undefined}
                onPointerEnter={(e) => e.pointerType === 'mouse' && choose(i, 160)}
                onPointerLeave={() => window.clearTimeout(resting.current)}
                onFocus={() => choose(i)}
                onClick={() => choose(i)}
              >
                {item.word}
              </button>
              {i < items.length - 1 ? ',' : '.'}
            </span>{' '}
          </Fragment>
        ))}
      </div>
      <div id="talk-panel" className="talk__panel" aria-live="polite">
        <p key={picked.word} className="talk__text">
          <span className="sr-only">{picked.word}: </span>
          {picked.text}
        </p>
        {service && (
          <a className="talk__book" href="#book" onClick={bookLink(onBook, service.id)}>
            <span>Book a {service.name}</span>
            <span className="talk__terms">
              <span aria-hidden="true">{durationLabel(service.durationMinutes)}</span>
              <span className="sr-only">{durationSpoken(service.durationMinutes)}</span>, {priceLabel(service, business?.locale ?? 'en-US')}
            </span>
          </a>
        )}
      </div>
    </section>
  );
}

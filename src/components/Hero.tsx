import type { Business, Service } from '@profitstudio/booking-engine';
import type { StartBooking } from '../App';
import { PHOTO_VARIANTS } from '../content/photoVariants';
import type { SiteValues } from '../lib/content';
import { bookLink } from '../lib/bookLink';
import { wide } from '../lib/lettering';
import type { Resource } from '../lib/resource';
import { durationLabel, durationSpoken, priceLabel, serviceFor } from '../lib/services';
import { Emphasis } from './Emphasis';
import { Photo } from './Photo';

interface HeroProps {
  values: SiteValues;
  services: Resource<Service[]>;
  business: Business | null;
  onBook: StartBooking;
}

const PHONE = '(max-width: 767px), (max-aspect-ratio: 4/5)';

/**
 * First screen: one person at two distances. The whole screen is her shoulder from an inch away; the tall
 * photograph on the centre line is the same shoulder from six feet. The headline grows the same way.
 */
export function Hero({ values, services, business, onBook }: HeroProps) {
  const near = values['hero.near'];
  const far = values['hero.far'];
  const title = values['hero.title'];
  const service = services.status === 'ready' ? serviceFor(services.data, values['hero.service']) : null;
  const letters = wide(title);
  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      {near && (
        <Photo
          className="hero__near"
          image={near}
          sizes="105vw"
          priority
          small={PHOTO_VARIANTS[near.src] ? { key: '/photos/near-tall-760.webp', media: PHONE, sizes: '170vw' } : undefined}
        />
      )}
      {far && (
        <figure className="hero__far">
          <Photo image={far} sizes="(max-width: 767px) 52vw, 34vw" priority />
          {values['hero.farNote'] && <figcaption>{values['hero.farNote']}</figcaption>}
        </figure>
      )}
      <h1 id="hero-title" className={`hero__title${letters.className}`} style={letters.style}>
        <Emphasis text={title} />
      </h1>
      {values['hero.intro'] && <p className="hero__intro">{values['hero.intro']}</p>}
      <a className="hero__book" href="#book" onClick={bookLink(onBook, service?.id)}>
        <span className="hero__cta">{values['hero.cta']}</span>
        {service && (
          <span className="hero__terms">
            <span aria-hidden="true">{durationLabel(service.durationMinutes)}</span>
            <span className="sr-only">{durationSpoken(service.durationMinutes)}</span>, {priceLabel(service, business?.locale ?? 'en-US')}
          </span>
        )}
      </a>
    </section>
  );
}

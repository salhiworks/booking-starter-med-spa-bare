import type { Business, Service } from '@profitstudio/booking-engine';
import type { StartBooking } from '../App';
import { PHOTO_VARIANTS } from '../content/photoVariants';
import type { SiteValues } from '../lib/content';
import { bookingReady, lastStep } from '../lib/booking';
import { bookLink } from '../lib/bookLink';
import type { Resource } from '../lib/resource';
import { serviceFor } from '../lib/services';
import { BookingFallback } from './booking/BookingFallback';
import { Emphasis } from './Emphasis';
import { Photo } from './Photo';

interface BookProps {
  values: SiteValues;
  business: Resource<Business>;
  services: Resource<Service[]>;
  onRetry: () => void;
  onBook: StartBooking;
}

const PHONE = '(max-width: 767px), (max-aspect-ratio: 4/5)';

/**
 * The other end of the first screen: the same person from across the street, one line of lettering split by her.
 * Then the invitation. #book, #book-title and <BookingFallback> stay: Book buttons land here while booking is off.
 */
export function Book({ values, business, services, onRetry, onBook }: BookProps) {
  const ready = bookingReady(business, services);
  const last = business.status === 'ready' ? lastStep(business.data.policies.autoConfirm) : null;
  const service = services.status === 'ready' ? serviceFor(services.data, values['hero.service']) : null;
  const photo = values['book.photo'];
  const echo = values['book.echo'];
  return (
    <>
      <div className="far">
        {photo && (
          <Photo
            className="far__photo"
            image={photo}
            sizes="100vw"
            small={PHOTO_VARIANTS[photo.src] ? { key: '/photos/street-tall-760.webp', media: PHONE, sizes: '140vw' } : undefined}
          />
        )}
        {echo && (
          <p className="far__echo">
            <Emphasis text={echo} />
          </p>
        )}
      </div>
      <section id="book" className="invite" aria-labelledby="book-title">
        <h2 id="book-title">
          <Emphasis text={values['book.title']} />
        </h2>
        <div className="invite__side">
          {ready ? (
            <>
              {values['book.intro'] && <p className="invite__text">{values['book.intro']}</p>}
              <a className="invite__book" href="#book" onClick={bookLink(onBook, service?.id)}>
                {values['hero.cta']}
              </a>
              {last && <p className="invite__last">{last.text}</p>}
            </>
          ) : (
            <BookingFallback business={business} services={services} onRetry={onRetry} />
          )}
        </div>
      </section>
    </>
  );
}

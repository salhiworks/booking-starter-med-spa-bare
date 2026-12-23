import type { Business, Service } from '@profitstudio/booking-engine';
import type { StartBooking } from '../App';
import type { SiteValues } from '../lib/content';
import { bookLink } from '../lib/bookLink';
import type { Resource } from '../lib/resource';
import { durationLabel, durationSpoken, groups, priceTerms, splitDescription } from '../lib/services';
import { Emphasis } from './Emphasis';
import { Notice } from './Notice';

interface ServicesProps {
  values: SiteValues;
  services: Resource<Service[]>;
  business: Business | null;
  onRetry: () => void;
  onBook: StartBooking;
}

/** The ledger: names end at the centre line, everything you pay begins there. Prices and lengths are the engine's own. */
export function Services({ values, services, business, onRetry, onBook }: ServicesProps) {
  const locale = business?.locale ?? 'en-US';
  return (
    <section id="services" className="ledger" aria-labelledby="services-title">
      <div className="ledger__head">
        <h2 id="services-title">
          <Emphasis text={values['services.title']} />
        </h2>
        {values['services.intro'] && <p>{values['services.intro']}</p>}
      </div>
      {services.status === 'loading' && <span className="skeleton skeleton--block" />}
      {services.status === 'error' && services.error.code !== 'NOT_CONFIGURED' && (
        <Notice tone="error" action={{ label: 'Try again', onClick: onRetry }}>
          <p>We couldn’t load the treatments just now.</p>
        </Notice>
      )}
      {services.status === 'ready' &&
        groups(services.data).map((g) => (
          <div className="ledger__group" key={g.id}>
            {g.label && <h3>{g.label}</h3>}
            <ul role="list">
              {g.services.map((s) => {
                const { lead } = splitDescription(s.description);
                const price = priceTerms(s, locale);
                return (
                  <li className="ledger__row" key={s.id}>
                    <p className="ledger__name">{s.name}</p>
                    <div className="ledger__facts">
                      <p className="ledger__price">
                        {price.kind === 'from' && <small>from </small>}
                        {price.amount}
                      </p>
                      <p className="ledger__length">
                        <span aria-hidden="true">{durationLabel(s.durationMinutes)}</span>
                        <span className="sr-only">{durationSpoken(s.durationMinutes)}</span>
                      </p>
                      <a className="ledger__book" href="#book" onClick={bookLink(onBook, s.id)}>
                        Book<span className="sr-only"> {s.name}</span>
                      </a>
                      {lead && <p className="ledger__lead">{lead}</p>}
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
    </section>
  );
}

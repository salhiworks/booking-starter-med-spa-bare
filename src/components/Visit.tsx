import type { Business } from '@profitstudio/booking-engine';
import type { SiteValues } from '../lib/content';
import type { Resource } from '../lib/resource';
import type { OpeningInfo } from '../lib/useOpening';
import { Emphasis } from './Emphasis';
import { Contact } from './parts/Contact';
import { Hours, OpenStatus } from './parts/Hours';
import { Photo } from './Photo';

interface VisitProps {
  values: SiteValues;
  business: Resource<Business>;
  opening: OpeningInfo;
  onRetry: () => void;
}

export function Visit({ values, business, opening, onRetry }: VisitProps) {
  const photo = values['visit.photo'];
  return (
    <section id="visit" className="place" aria-labelledby="visit-title">
      {photo && <Photo className="place__photo" image={photo} sizes="(max-width: 767px) 130vw, 66vw" />}
      <div className="place__find">
        <h2 id="visit-title">
          <Emphasis text={values['visit.title']} />
        </h2>
        {values['visit.note'] && <p className="place__note">{values['visit.note']}</p>}
        <Contact business={business} />
        {values['visit.notices'] && <p className="place__notices">{values['visit.notices']}</p>}
      </div>
      <div className="place__hours">
        <OpenStatus opening={opening} />
        <Hours business={business} opening={opening} onRetry={onRetry} />
      </div>
    </section>
  );
}

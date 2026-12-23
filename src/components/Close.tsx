import type { SiteValues } from '../lib/content';
import { Photo } from './Photo';

/** One paragraph, set in the empty glass beside a drop of serum. */
export function Close({ values }: { values: SiteValues }) {
  const photo = values['close.photo'];
  return (
    <section className="close" aria-label="What we think">
      {photo && <Photo className="close__photo" image={photo} sizes="(max-width: 767px) 178vw, 100vw" />}
      <p className="close__text">{values['close.text']}</p>
    </section>
  );
}

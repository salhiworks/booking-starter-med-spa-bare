import type { SiteValues } from '../lib/content';
import { Emphasis } from './Emphasis';

/** Sales lines this clinic doesn't use, and what happens instead. */
export function Never({ values }: { values: SiteValues }) {
  const lines = values['never.lines'];
  if (!lines.length) return null;
  return (
    <section className="never" aria-labelledby="never-title">
      <h2 id="never-title">
        <Emphasis text={values['never.title']} />
      </h2>
      <ul role="list">
        {lines.map((l) => (
          <li key={l.line}>
            <p className="never__line">“{l.line}”</p>
            <p className="never__instead">{l.instead}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

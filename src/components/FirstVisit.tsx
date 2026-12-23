import type { SiteValues } from '../lib/content';
import { Emphasis } from './Emphasis';
import { Photo } from './Photo';

/** What happens, said around one tall photograph whose wall runs on into the page. */
export function FirstVisit({ values }: { values: SiteValues }) {
  const photo = values['first.photo'];
  return (
    <section id="first" className="meet" aria-labelledby="first-title">
      <h2 id="first-title">
        <Emphasis text={values['first.title']} />
      </h2>
      {photo && <Photo className="meet__photo" image={photo} sizes="(max-width: 767px) 110vw, 56vw" />}
      <ol role="list" className="meet__moments">
        {values['first.moments'].map((m) => (
          <li key={m.title}>
            <h3>{m.title}</h3>
            <p>{m.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

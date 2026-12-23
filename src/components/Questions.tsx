import type { SiteValues } from '../lib/content';
import { Emphasis } from './Emphasis';
import { Photo } from './Photo';

export function Questions({ values }: { values: SiteValues }) {
  const photo = values['questions.photo'];
  return (
    <section id="questions" className="asked" aria-labelledby="questions-title">
      {photo && <Photo className="asked__photo" image={photo} sizes="(max-width: 767px) 100vw, 40vw" />}
      <div className="asked__list">
        <h2 id="questions-title">
          <Emphasis text={values['questions.title']} />
        </h2>
        {values['questions.items'].map((q) => (
          <div className="asked__item" key={q.question}>
            <h3>{q.question}</h3>
            <p>{q.answer}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

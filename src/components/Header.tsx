import type { StartBooking } from '../App';
import { bookLink } from '../lib/bookLink';
import type { SiteValues } from '../lib/content';
import { NAV } from '../lib/nav';
import { useHeader } from '../lib/useHeader';

/**
 * The name on the left, the links split either side of the page's centre line (where the tall photograph hangs),
 * Book on the right. Over the first screen it has no ground of its own; after that it stands on umber.
 */
export function Header({ values, onBook }: { values: SiteValues; onBook: StartBooking }) {
  const { scrolled, open, setOpen } = useHeader(40);
  const logo = values['brand.logo'];
  const book = bookLink(onBook);
  const links = NAV.filter((item) => item.header !== false);
  return (
    <header className={`top${scrolled ? ' is-scrolled' : ''}${open ? ' is-open' : ''}`}>
      <a className="top__name" href="#top" aria-label={`${values['brand.wordmark']}, top of the page`}>
        {logo ? <img src={logo.src} alt="" width={logo.width ?? 160} height={logo.height ?? 40} decoding="async" /> : values['brand.wordmark']}
      </a>
      <nav className="top__nav" aria-label="Sections">
        {[links.slice(0, 2), links.slice(2)].map((half) => (
          <ul role="list" key={half[0]?.href}>
            {half.map((item) => (
              <li key={item.href}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
          </ul>
        ))}
      </nav>
      <a
        className="top__book"
        href="#book"
        onClick={(e) => {
          setOpen(false);
          book(e);
        }}
      >
        Book
      </a>
      <button type="button" className="top__toggle" aria-expanded={open} aria-controls="phone-menu" onClick={() => setOpen((v) => !v)}>
        <span className="top__lines" aria-hidden="true" />
        <span className="sr-only">{open ? 'Close menu' : 'Menu'}</span>
      </button>
      <nav id="phone-menu" className="top__menu" aria-label="Sections" hidden={!open}>
        <ul role="list">
          {NAV.map((item) => (
            <li key={item.href}>
              <a href={item.href} onClick={() => setOpen(false)}>
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

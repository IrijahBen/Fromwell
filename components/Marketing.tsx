/* eslint-disable @next/next/no-img-element */
import { SITE_NAME, SITE_TAGLINE, SUPPORT_EMAIL } from '@/lib/site';

export type PublicBook = {
  id: string;
  title: string;
  description: string;
  price: string;
  selarUrl: string;
  cover: string | null;
};

export function BrandMark() {
  const words = SITE_NAME.split(' ');
  const first = words.slice(0, -1).join(' ') || SITE_NAME;
  const last = words.length > 1 ? words[words.length - 1] : '';
  return (
    <span className="brand-mark" aria-hidden="true">
      <b>{SITE_NAME.split(/[\s-]+/).slice(0, 2).map((w) => w[0]).join('').toUpperCase()}</b>
      <span>{first}{last && <em>{last}</em>}</span>
    </span>
  );
}

/** Opens the book's Selar checkout in a new tab. */
export function BuyButton({
  href,
  children = 'GET YOUR COPY NOW',
  compact = false,
  dark = false,
}: {
  href: string;
  children?: React.ReactNode;
  compact?: boolean;
  dark?: boolean;
}) {
  return (
    <a className={`buy-button${compact ? ' compact' : ''}${dark ? ' dark' : ''}`} href={href} target="_blank" rel="noopener noreferrer">
      {children}
      <span aria-hidden="true">→</span>
    </a>
  );
}

export function SiteNav({ buyHref, home = false }: { buyHref?: string; home?: boolean }) {
  const p = home ? '' : '/';
  return (
    <nav className="nav shell">
      <a href={home ? '#top' : '/'} className="brand" aria-label={`${SITE_NAME} home`}><BrandMark /></a>
      <div className="nav-links">
        <a href={`${p}#features`}>What&rsquo;s inside</a>
        <a href={`${p}#how-it-works`}>How it works</a>
        <a href="/books">Books</a>
        <a href={`${p}#faq`}>FAQ</a>
      </div>
      {buyHref ? <BuyButton compact href={buyHref}>GET THE GUIDE</BuyButton> : <a className="buy-button compact" href="/">HOME</a>}
    </nav>
  );
}

export function SiteFooter() {
  return (
    <footer>
      <div className="shell">
        <a href="/" className="brand" aria-label={`${SITE_NAME} home`}><BrandMark /></a>
        <p>{SITE_TAGLINE}</p>
        <nav className="footer-nav" aria-label="Footer">
          <div className="footer-group">
            <h2>Explore</h2>
            <a href="/#features">What&rsquo;s inside the guide</a>
            <a href="/#how-it-works">How it works</a>
            <a href="/#faq">Questions</a>
          </div>
          <div className="footer-group">
            <h2>Library</h2>
            <a href="/books">All books</a>
          </div>
          <div className="footer-group">
            <h2>Support</h2>
            {SUPPORT_EMAIL ? <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a> : <a href="/#faq">How delivery works</a>}
          </div>
        </nav>
        <div className="footer-meta"><span>© {new Date().getFullYear()} {SITE_NAME}</span></div>
      </div>
    </footer>
  );
}

export function BookCard({ book }: { book: PublicBook }) {
  return (
    <article className="book-card">
      <div className="book-card-cover">
        {book.cover ? <img src={`/uploads/${book.cover}`} alt={`${book.title} cover`} loading="lazy" /> : <span aria-hidden="true">{book.title.slice(0, 2).toUpperCase()}</span>}
      </div>
      <h3>{book.title}</h3>
      <p>{book.description}</p>
      <div className="book-card-foot">
        <span className="book-card-price">{book.price}</span>
        <BuyButton compact href={book.selarUrl}>BUY NOW</BuyButton>
      </div>
    </article>
  );
}

export function StickyCta({ price, href }: { price: string; href: string }) {
  return (
    <div className="sticky-cta" role="complementary" aria-label="Buy the guide">
      <span>30 Days to FormWell Abs • {price}</span>
      <BuyButton href={href}>GET THE GUIDE</BuyButton>
    </div>
  );
}

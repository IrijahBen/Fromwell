import type { Metadata } from 'next';
import { db } from '@/lib/db';
import { BookCard, SiteFooter, SiteNav } from '@/components/Marketing';
import { DEFAULT_SELAR_URL } from '@/lib/site';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = {
  title: 'Books | FormWell Books',
  description: 'Browse every book in the library. Pick a title and check out securely on Selar.',
};

export default async function BooksPage() {
  const books = await db.book.findMany({ where: { published: true }, orderBy: [{ featured: 'desc' }, { createdAt: 'desc' }] });
  const main = books.find((b) => b.featured) ?? books[0];
  return (
    <main className="books-page">
      <SiteNav buyHref={main?.selarUrl ?? DEFAULT_SELAR_URL} />
      <section className="books-hero shell">
        <span className="section-kicker">THE LIBRARY</span>
        <h1>Books you can<br /><em>start today.</em></h1>
        <p>Pick a title, tap buy and complete your purchase on Selar. Your copy is delivered after payment.</p>
      </section>
      <section className="books-list shell">
        {books.length === 0 ? (
          <p className="books-empty">No books yet. Check back soon.</p>
        ) : (
          <div className="book-cards">{books.map((b) => <BookCard key={b.id} book={b} />)}</div>
        )}
      </section>
      <SiteFooter />
    </main>
  );
}

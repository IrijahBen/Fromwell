import { existsSync } from 'node:fs';
import path from 'node:path';
import { db } from './db';
import { DEFAULT_PRICE, DEFAULT_SELAR_URL } from './site';

/** The main book drives the homepage: its price, Selar link and cover. */
export async function getHomeData() {
  const books = await db.book.findMany({ where: { published: true }, orderBy: [{ featured: 'desc' }, { createdAt: 'desc' }] });
  const mainBook = books.find((b) => b.featured) ?? books[0];

  const main = {
    title: mainBook?.title ?? '30 Days to FormWell Abs',
    price: mainBook?.price ?? DEFAULT_PRICE,
    selarUrl: mainBook?.selarUrl ?? DEFAULT_SELAR_URL,
    coverSrc: mainBook?.cover ? `/uploads/${mainBook.cover}` : '/cover.webp',
  };

  // Real ebook page crops: drop public/previews/1.webp … 5.webp (or .jpg/.png).
  const previews = [1, 2, 3, 4, 5].map((n) => {
    for (const ext of ['webp', 'jpg', 'png']) {
      if (existsSync(path.join(process.cwd(), 'public', 'previews', `${n}.${ext}`))) return `/previews/${n}.${ext}`;
    }
    return null;
  });

  const testimonials = await db.testimonial.findMany({ where: { published: true }, orderBy: { createdAt: 'desc' } });

  const others = books.filter((b) => b.id !== mainBook?.id).slice(0, 3);
  return { main, previews, others, testimonials, hasBooks: books.length > 0 };
}

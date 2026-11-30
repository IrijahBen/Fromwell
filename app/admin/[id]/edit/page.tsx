import { notFound } from 'next/navigation';
import { requireAdmin } from '@/lib/auth';
import { db } from '@/lib/db';
import BookForm from '@/components/BookForm';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Admin · Edit book' };

export default async function EditBook({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ error?: string }>;
}) {
  await requireAdmin();
  const { id } = await params;
  const { error } = await searchParams;
  const book = await db.book.findUnique({ where: { id } });
  if (!book) notFound();
  return (
    <main className="adm-wrap adm-narrow">
      <h1>Edit book</h1>
      <BookForm book={book} error={error} />
    </main>
  );
}

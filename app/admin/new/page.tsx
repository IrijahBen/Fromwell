import { requireAdmin } from '@/lib/auth';
import BookForm from '@/components/BookForm';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Admin · Add book' };

export default async function NewBook({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  await requireAdmin();
  const { error } = await searchParams;
  return (
    <main className="adm-wrap adm-narrow">
      <h1>Add a book</h1>
      <BookForm error={error} />
    </main>
  );
}

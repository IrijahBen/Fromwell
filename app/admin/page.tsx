import { db } from '@/lib/db';
import { requireAdmin } from '@/lib/auth';
import { coverUrl } from '@/lib/uploads';
import AdminTabs from '@/components/AdminTabs';
import { deleteBook, logout, toggleBook } from './actions';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Admin · Books' };

export default async function AdminHome({ searchParams }: { searchParams: Promise<{ saved?: string; deleted?: string }> }) {
  await requireAdmin();
  const sp = await searchParams;
  const books = await db.book.findMany({ orderBy: [{ featured: 'desc' }, { createdAt: 'desc' }] });

  return (
    <main className="adm-wrap">
      <AdminTabs current="books" />
      <header className="adm-head">
        <div>
          <h1>Books</h1>
          <p className="adm-muted">Add books, edit descriptions and set the Selar link each Buy button opens.</p>
        </div>
        <div className="adm-actions">
          <a href="/" target="_blank" className="btn btn-ghost">View site</a>
          <a href="/admin/new" className="btn">+ Add book</a>
          <form action={logout}><button className="btn btn-ghost" type="submit">Log out</button></form>
        </div>
      </header>

      {sp.saved && <p className="adm-ok" role="status">Saved.</p>}
      {sp.deleted && <p className="adm-ok" role="status">Book deleted.</p>}

      {books.length === 0 ? (
        <div className="adm-card"><p>No books yet. Click “Add book” to post your first one.</p></div>
      ) : (
        <ul className="adm-list">
          {books.map((b) => {
            const img = coverUrl(b.cover);
            return (
              <li key={b.id} className="adm-item">
                {img ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={img} alt="" className="adm-thumb" />
                ) : (
                  <div className="adm-thumb adm-thumb-empty">No cover</div>
                )}
                <div className="adm-info">
                  <h2>{b.title}</h2>
                  <p className="adm-muted">{b.price} · <a href={b.selarUrl} target="_blank" rel="noopener noreferrer">{b.selarUrl}</a></p>
                  <p className="adm-desc">{b.description.slice(0, 160)}{b.description.length > 160 ? '…' : ''}</p>
                  <div className="adm-badges">
                    <span className={b.published ? 'badge on' : 'badge'}>{b.published ? 'Published' : 'Draft'}</span>
                    {b.featured && <span className="badge star">Featured</span>}
                  </div>
                </div>
                <div className="adm-side">
                  <a href={`/admin/${b.id}/edit`} className="btn btn-sm">Edit</a>
                  <form action={toggleBook}>
                    <input type="hidden" name="id" value={b.id} />
                    <input type="hidden" name="field" value="published" />
                    <button className="btn btn-sm btn-ghost" type="submit">{b.published ? 'Unpublish' : 'Publish'}</button>
                  </form>
                  <form action={toggleBook}>
                    <input type="hidden" name="id" value={b.id} />
                    <input type="hidden" name="field" value="featured" />
                    <button className="btn btn-sm btn-ghost" type="submit">{b.featured ? 'Unfeature' : 'Make featured'}</button>
                  </form>
                  <form action={deleteBook}>
                    <input type="hidden" name="id" value={b.id} />
                    <button className="btn btn-sm btn-danger" type="submit">Delete</button>
                  </form>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </main>
  );
}

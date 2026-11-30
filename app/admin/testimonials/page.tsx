import { db } from '@/lib/db';
import { requireAdmin } from '@/lib/auth';
import { coverUrl } from '@/lib/uploads';
import AdminTabs from '@/components/AdminTabs';
import { logout } from '../actions';
import { deleteTestimonial, toggleTestimonial } from '../testimonial-actions';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Admin · Testimonials' };

export default async function AdminTestimonials({ searchParams }: { searchParams: Promise<{ saved?: string; deleted?: string }> }) {
  await requireAdmin();
  const sp = await searchParams;
  const items = await db.testimonial.findMany({ orderBy: { createdAt: 'desc' } });

  return (
    <main className="adm-wrap">
      <AdminTabs current="testimonials" />
      <header className="adm-head">
        <div>
          <h1>Testimonials</h1>
          <p className="adm-muted">Upload a photo of someone who used the book and describe their body structure result.</p>
        </div>
        <div className="adm-actions">
          <a href="/#results" target="_blank" className="btn btn-ghost">View site</a>
          <a href="/admin/testimonials/new" className="btn">+ Add testimonial</a>
          <form action={logout}><button className="btn btn-ghost" type="submit">Log out</button></form>
        </div>
      </header>

      {sp.saved && <p className="adm-ok" role="status">Saved.</p>}
      {sp.deleted && <p className="adm-ok" role="status">Testimonial deleted.</p>}

      {items.length === 0 ? (
        <div className="adm-card"><p>No testimonials yet. Click “Add testimonial” to post the first one. The section stays hidden on the website until you publish at least one.</p></div>
      ) : (
        <ul className="adm-list">
          {items.map((t) => (
            <li key={t.id} className="adm-item">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={coverUrl(t.image) as string} alt="" className="adm-thumb" />
              <div className="adm-info">
                <h2>{t.name}</h2>
                <p className="adm-desc">{t.description}</p>
                <div className="adm-badges"><span className={t.published ? 'badge on' : 'badge'}>{t.published ? 'Published' : 'Hidden'}</span></div>
              </div>
              <div className="adm-side">
                <a href={`/admin/testimonials/${t.id}/edit`} className="btn btn-sm">Edit</a>
                <form action={toggleTestimonial}>
                  <input type="hidden" name="id" value={t.id} />
                  <button className="btn btn-sm btn-ghost" type="submit">{t.published ? 'Hide' : 'Publish'}</button>
                </form>
                <form action={deleteTestimonial}>
                  <input type="hidden" name="id" value={t.id} />
                  <button className="btn btn-sm btn-danger" type="submit">Delete</button>
                </form>
              </div>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}

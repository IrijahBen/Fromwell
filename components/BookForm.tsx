import { saveBook } from '@/app/admin/actions';
import { coverUrl } from '@/lib/uploads';

type Book = {
  id: string;
  title: string;
  description: string;
  price: string;
  selarUrl: string;
  cover: string | null;
  published: boolean;
  featured: boolean;
};

export default function BookForm({ book, error }: { book?: Book; error?: string }) {
  const img = coverUrl(book?.cover);
  return (
    <form action={saveBook} className="adm-form">
      {book && <input type="hidden" name="id" value={book.id} />}
      {error && <p className="adm-error" role="alert">{error}</p>}

      <label>
        Book title
        <input name="title" required defaultValue={book?.title} placeholder="30 Days to FormWell Abs" />
      </label>

      <label>
        Description
        <textarea name="description" required rows={7} defaultValue={book?.description} placeholder="What the reader gets…" />
      </label>

      <div className="adm-row">
        <label>
          Price (shown on the page)
          <input name="price" defaultValue={book?.price ?? '₦7,500'} placeholder="₦7,500" />
        </label>
        <label>
          Selar link (opens when &ldquo;Buy&rdquo; is clicked)
          <input name="selarUrl" type="url" required defaultValue={book?.selarUrl} placeholder="https://selar.com/30daysabs" />
        </label>
      </div>

      <label>
        Cover image {book ? '(leave empty to keep the current one)' : ''}
        <input name="cover" type="file" accept="image/png,image/jpeg,image/webp" />
        <small>PNG, JPG or WEBP, up to 5 MB. Saved on this server.</small>
      </label>
      {img && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={img} alt="Current cover" className="adm-current" />
      )}

      <div className="adm-checks">
        <label className="adm-check">
          <input type="checkbox" name="published" defaultChecked={book?.published ?? true} /> Published (visible on the website)
        </label>
        <label className="adm-check">
          <input type="checkbox" name="featured" defaultChecked={book?.featured ?? false} /> Featured (the main book; all landing-page buttons go to its Selar link)
        </label>
      </div>

      <div className="adm-actions">
        <button type="submit" className="btn">{book ? 'Save changes' : 'Add book'}</button>
        <a href="/admin" className="btn btn-ghost">Cancel</a>
      </div>
    </form>
  );
}

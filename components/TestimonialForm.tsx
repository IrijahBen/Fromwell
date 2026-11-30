import { saveTestimonial } from '@/app/admin/testimonial-actions';
import { coverUrl } from '@/lib/uploads';

type T = { id: string; name: string; description: string; image: string; published: boolean };

export default function TestimonialForm({ item, error }: { item?: T; error?: string }) {
  const img = coverUrl(item?.image);
  return (
    <form action={saveTestimonial} className="adm-form">
      {item && <input type="hidden" name="id" value={item.id} />}
      {error && <p className="adm-error" role="alert">{error}</p>}

      <label>
        Name (as it will be shown)
        <input name="name" required defaultValue={item?.name} placeholder="Chidi, 27" maxLength={80} />
      </label>

      <label>
        Body structure / result description
        <textarea
          name="description"
          required
          rows={5}
          maxLength={600}
          defaultValue={item?.description}
          placeholder="e.g. Leaner midsection, clearer upper-ab definition and a tighter waistline after following the programme consistently."
        />
        <small>Up to 600 characters. Describe what you can honestly see in the photo.</small>
      </label>

      <label>
        Photo {item ? '(leave empty to keep the current one)' : ''}
        <input name="image" type="file" accept="image/png,image/jpeg,image/webp" required={!item} />
        <small>PNG, JPG or WEBP, up to 5 MB. Portrait photos look best. Only upload photos of people who gave permission.</small>
      </label>
      {img && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={img} alt="Current photo" className="adm-current" />
      )}

      <div className="adm-checks">
        <label className="adm-check">
          <input type="checkbox" name="published" defaultChecked={item?.published ?? true} /> Published (visible on the website)
        </label>
      </div>

      <div className="adm-actions">
        <button type="submit" className="btn">{item ? 'Save changes' : 'Add testimonial'}</button>
        <a href="/admin/testimonials" className="btn btn-ghost">Cancel</a>
      </div>
    </form>
  );
}

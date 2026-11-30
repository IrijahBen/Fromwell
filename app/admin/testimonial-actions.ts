'use server';

import { redirect } from 'next/navigation';
import { db } from '@/lib/db';
import { requireAdmin } from '@/lib/auth';
import { deleteImage, saveImage } from '@/lib/uploads';

export async function saveTestimonial(formData: FormData) {
  await requireAdmin();

  const id = String(formData.get('id') ?? '') || null;
  const back = id ? `/admin/testimonials/${id}/edit` : '/admin/testimonials/new';
  const fail = (msg: string) => redirect(`${back}?error=${encodeURIComponent(msg)}`);

  const name = String(formData.get('name') ?? '').trim();
  const description = String(formData.get('description') ?? '').trim();
  const published = formData.get('published') === 'on';
  const file = formData.get('image');

  if (!name) fail('Name is required.');
  if (!description) fail('Please describe the body structure / result.');
  if (description.length > 600) fail('Description is too long (600 characters max).');

  const existing = id ? await db.testimonial.findUnique({ where: { id } }) : null;
  if (id && !existing) redirect('/admin/testimonials');

  let image = existing?.image ?? null;
  if (file instanceof File && file.size > 0) {
    try {
      const saved = await saveImage(file);
      if (existing?.image) await deleteImage(existing.image);
      image = saved;
    } catch (e) {
      fail(e instanceof Error ? e.message : 'Could not save the image.');
    }
  }
  if (!image) fail('Please upload a photo.');

  const data = { name, description, published, image: image as string };
  if (id) await db.testimonial.update({ where: { id }, data });
  else await db.testimonial.create({ data });

  redirect('/admin/testimonials?saved=1');
}

export async function deleteTestimonial(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get('id') ?? '');
  const t = await db.testimonial.findUnique({ where: { id } });
  if (t) {
    await db.testimonial.delete({ where: { id } });
    await deleteImage(t.image);
  }
  redirect('/admin/testimonials?deleted=1');
}

export async function toggleTestimonial(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get('id') ?? '');
  const t = await db.testimonial.findUnique({ where: { id } });
  if (t) await db.testimonial.update({ where: { id }, data: { published: !t.published } });
  redirect('/admin/testimonials');
}
